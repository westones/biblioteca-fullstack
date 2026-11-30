// Suite de usuarios: CRUD y permisos por rol (admin / user).
import './helpers/setupEnv.js';
import test, { before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/appTest.js';
import { conectar, limpiar, desconectar } from './helpers/testDb.js';
import { crearUsuario } from './helpers/auth.js';

const admin = { username: 'admin_bb', email: 'admin@example.com', password: 'Abcdef123', role: 'admin' };
const ana = { username: 'ana_lopez', email: 'ana@example.com', password: 'Abcdef123' };
const luis = { username: 'luis_ruiz', email: 'luis@example.com', password: 'Abcdef123' };

before(conectar);
beforeEach(limpiar);
after(desconectar);

test('GET /api/users: el admin recibe la lista', async () => {
  const adminSesion = await crearUsuario(admin);
  await crearUsuario(ana);

  const res = await request(app)
    .get('/api/users')
    .set('Authorization', `Bearer ${adminSesion.token}`);

  assert.equal(res.status, 200);
  assert.equal(res.body.users.length, 2);
  assert.ok(res.body.users.every((u) => u.password === undefined));
});

test('GET /api/users: un usuario normal recibe 403', async () => {
  const sesion = await crearUsuario(ana);

  const res = await request(app)
    .get('/api/users')
    .set('Authorization', `Bearer ${sesion.token}`);

  assert.equal(res.status, 403);
  assert.equal(res.body.msg, 'No tienes permisos para esta acción');
});

test('GET /api/users/:id: cada usuario ve el suyo y el admin ve cualquiera', async () => {
  const adminSesion = await crearUsuario(admin);
  const anaSesion = await crearUsuario(ana);
  const luisSesion = await crearUsuario(luis);

  const propio = await request(app)
    .get(`/api/users/${anaSesion.id}`)
    .set('Authorization', `Bearer ${anaSesion.token}`);
  assert.equal(propio.status, 200);
  assert.equal(propio.body.user.email, ana.email);

  const ajeno = await request(app)
    .get(`/api/users/${luisSesion.id}`)
    .set('Authorization', `Bearer ${anaSesion.token}`);
  assert.equal(ajeno.status, 403);

  const comoAdmin = await request(app)
    .get(`/api/users/${luisSesion.id}`)
    .set('Authorization', `Bearer ${adminSesion.token}`);
  assert.equal(comoAdmin.status, 200);
});

test('PUT /api/users/:id: el usuario actualiza su perfil', async () => {
  const sesion = await crearUsuario(ana);

  const res = await request(app)
    .put(`/api/users/${sesion.id}`)
    .set('Authorization', `Bearer ${sesion.token}`)
    .send({ username: 'ana_garcia' });

  assert.equal(res.status, 200);
  assert.equal(res.body.user.username, 'ana_garcia');
  assert.equal(res.body.user.password, undefined);
});

test('PUT /api/users/:id: el campo role no se puede cambiar', async () => {
  const sesion = await crearUsuario(ana);

  const res = await request(app)
    .put(`/api/users/${sesion.id}`)
    .set('Authorization', `Bearer ${sesion.token}`)
    .send({ username: 'ana_garcia', role: 'admin' });

  assert.equal(res.status, 200);
  assert.equal(res.body.user.role, 'user');
});

test('PUT /api/users/:id: no se puede modificar otro usuario', async () => {
  const anaSesion = await crearUsuario(ana);
  const luisSesion = await crearUsuario(luis);

  const res = await request(app)
    .put(`/api/users/${luisSesion.id}`)
    .set('Authorization', `Bearer ${anaSesion.token}`)
    .send({ username: 'secuestrado' });

  assert.equal(res.status, 403);
});

test('DELETE /api/users/:id: no se puede borrar otro usuario', async () => {
  const anaSesion = await crearUsuario(ana);
  const luisSesion = await crearUsuario(luis);

  const res = await request(app)
    .delete(`/api/users/${luisSesion.id}`)
    .set('Authorization', `Bearer ${anaSesion.token}`);

  assert.equal(res.status, 403);
});

test('DELETE /api/users/:id: el admin borra y el usuario ya no puede entrar', async () => {
  const adminSesion = await crearUsuario(admin);
  const luisSesion = await crearUsuario(luis);

  const res = await request(app)
    .delete(`/api/users/${luisSesion.id}`)
    .set('Authorization', `Bearer ${adminSesion.token}`);
  assert.equal(res.status, 200);
  assert.equal(res.body.msg, 'Usuario eliminado');

  const login = await request(app)
    .post('/api/auth/login')
    .send({ email: luis.email, password: luis.password });
  assert.equal(login.status, 401);
});

test('GET /api/users/:id: un id inexistente devuelve 404', async () => {
  const adminSesion = await crearUsuario(admin);

  const res = await request(app)
    .get('/api/users/64b7f3c2f1a2b3c4d5e6f7a8')
    .set('Authorization', `Bearer ${adminSesion.token}`);

  assert.equal(res.status, 404);
  assert.equal(res.body.msg, 'Usuario no encontrado');
});
