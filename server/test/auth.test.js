// Suite de autenticación: registro, login, perfil y logout con blacklist.
import './helpers/setupEnv.js';
import test, { before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/appTest.js';
import { conectar, limpiar, desconectar } from './helpers/testDb.js';
import { crearUsuario } from './helpers/auth.js';

const usuario = { username: 'ana_lopez', email: 'ana@example.com', password: 'Abcdef123' };

before(conectar);
beforeEach(limpiar);
after(desconectar);

test('registro: crea el usuario y no devuelve el password', async () => {
  const res = await request(app).post('/api/auth/register').send(usuario);

  assert.equal(res.status, 201);
  assert.equal(res.body.msg, 'Usuario creado');
  assert.equal(res.body.user.email, usuario.email);
  assert.equal(res.body.user.role, 'user');
  assert.equal(res.body.user.password, undefined);
  assert.equal(res.body.user.__v, undefined);
});

test('registro: un email repetido devuelve 409', async () => {
  await request(app).post('/api/auth/register').send(usuario);
  const res = await request(app).post('/api/auth/register').send(usuario);

  assert.equal(res.status, 409);
  assert.equal(res.body.msg, 'Ya existe un registro con ese valor');
});

test('registro: password sin mayúscula devuelve 400 con el campo', async () => {
  const res = await request(app)
    .post('/api/auth/register')
    .send({ ...usuario, password: 'abcdef123' });

  assert.equal(res.status, 400);
  assert.equal(res.body.msg, 'Error de validación');
  assert.ok(res.body.errors.some((e) => e.campo === 'password'));
});

test('login: devuelve token y cookie httpOnly con SameSite=Strict', async () => {
  await request(app).post('/api/auth/register').send(usuario);
  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: usuario.email, password: usuario.password });

  assert.equal(res.status, 200);
  assert.equal(res.body.msg, 'Sesión iniciada');
  assert.ok(res.body.token);
  assert.equal(res.body.user.password, undefined);

  const cookie = res.headers['set-cookie'].join(';');
  assert.match(cookie, /token=/);
  assert.match(cookie, /HttpOnly/);
  assert.match(cookie, /SameSite=Strict/);
});

test('login: contraseña incorrecta devuelve 401', async () => {
  await request(app).post('/api/auth/register').send(usuario);
  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: usuario.email, password: 'OtraCosa123' });

  assert.equal(res.status, 401);
  assert.equal(res.body.msg, 'Email o contraseña incorrectos');
});

test('perfil: sin token devuelve 401', async () => {
  const res = await request(app).get('/api/auth/profile');
  assert.equal(res.status, 401);
});

test('perfil: con token devuelve el usuario autenticado', async () => {
  const { token } = await crearUsuario(usuario);
  const res = await request(app).get('/api/auth/profile').set('Authorization', `Bearer ${token}`);

  assert.equal(res.status, 200);
  assert.equal(res.body.user.email, usuario.email);
  assert.equal(res.body.user.password, undefined);
});

test('logout: invalida el token en la siguiente petición', async () => {
  const { token } = await crearUsuario(usuario);

  const logout = await request(app).post('/api/auth/logout').set('Authorization', `Bearer ${token}`);
  assert.equal(logout.status, 200);
  assert.equal(logout.body.msg, 'Sesión cerrada');

  const perfil = await request(app).get('/api/auth/profile').set('Authorization', `Bearer ${token}`);
  assert.equal(perfil.status, 401);
  assert.equal(perfil.body.msg, 'Token revocado');
});

test('logout: no toca los tokens de otras sesiones', async () => {
  const { token } = await crearUsuario(usuario);
  const segundaSesion = await request(app)
    .post('/api/auth/login')
    .send({ email: usuario.email, password: usuario.password });

  await request(app).post('/api/auth/logout').set('Authorization', `Bearer ${token}`);

  const perfil = await request(app)
    .get('/api/auth/profile')
    .set('Authorization', `Bearer ${segundaSesion.body.token}`);
  assert.equal(perfil.status, 200);
});
