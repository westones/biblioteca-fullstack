// Suite de socios: CRUD, validación y código de socio automático.
import './helpers/setupEnv.js';
import test, { before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/appTest.js';
import { conectar, limpiar, desconectar } from './helpers/testDb.js';
import { crearUsuario } from './helpers/auth.js';

const socio = {
  nombre: 'Marta',
  apellidos: 'Sanz Gil',
  email: 'marta@example.com',
  telefono: '600123456',
  tipo: 'estudiante',
};

let token;
let tokenLector;

before(conectar);
beforeEach(async () => {
  await limpiar();
  ({ token } = await crearUsuario({
    username: 'soc_admin',
    email: 'admin@socios.test',
    role: 'admin',
  }));
  ({ token: tokenLector } = await crearUsuario({
    username: 'soc_lector',
    email: 'lector@socios.test',
  }));
});
after(desconectar);

const crearSocio = (datos = socio) =>
  request(app).post('/socios').set('Authorization', `Bearer ${token}`).send(datos);

test('POST /socios: sin token devuelve 401', async () => {
  const res = await request(app).post('/socios').send(socio);
  assert.equal(res.status, 401);
});

test('POST /socios: un usuario normal devuelve 403', async () => {
  const res = await request(app)
    .post('/socios')
    .set('Authorization', `Bearer ${tokenLector}`)
    .send(socio);

  assert.equal(res.status, 403);
  assert.equal(res.body.msg, 'No tienes permisos para esta acción');
});

test('POST /socios: crea el socio con código generado', async () => {
  const res = await crearSocio();

  assert.equal(res.status, 201);
  assert.equal(res.body.msg, 'Socio insertado');
  assert.match(res.body.socio.codigoSocio, /^SOC-/);
  assert.equal(res.body.socio.activo, true);
});

test('POST /socios: email duplicado devuelve 409', async () => {
  await crearSocio();
  const res = await crearSocio();

  assert.equal(res.status, 409);
  assert.equal(res.body.msg, 'Ya existe un registro con ese valor');
});

test('POST /socios: datos inválidos devuelven 400 con los campos', async () => {
  const res = await crearSocio({ ...socio, nombre: '', email: 'no-es-email', telefono: '123' });

  assert.equal(res.status, 400);
  const campos = res.body.errors.map((e) => e.campo);
  assert.ok(campos.includes('nombre'));
  assert.ok(campos.includes('email'));
  assert.ok(campos.includes('telefono'));
});

test('GET /socios: sin token devuelve 401', async () => {
  const res = await request(app).get('/socios');
  assert.equal(res.status, 401);
});

test('GET /socios: un usuario normal devuelve 403', async () => {
  const res = await request(app).get('/socios').set('Authorization', `Bearer ${tokenLector}`);
  assert.equal(res.status, 403);
});

test('GET /socios: filtra por tipo y pagina', async () => {
  await crearSocio();
  await crearSocio({ ...socio, nombre: 'Pablo', email: 'pablo@example.com', tipo: 'profesor' });

  const res = await request(app)
    .get('/socios?tipo=profesor')
    .set('Authorization', `Bearer ${token}`);

  assert.equal(res.status, 200);
  assert.equal(res.body.meta.total, 1);
  assert.equal(res.body.data[0].nombre, 'Pablo');
});

test('GET /socios/:id: devuelve el socio y 404 si no existe', async () => {
  const creado = await crearSocio();

  const encontrado = await request(app)
    .get(`/socios/${creado.body.socio._id}`)
    .set('Authorization', `Bearer ${token}`);
  assert.equal(encontrado.status, 200);
  assert.equal(encontrado.body.email, socio.email);

  const inexistente = await request(app)
    .get('/socios/64b7f3c2f1a2b3c4d5e6f7a8')
    .set('Authorization', `Bearer ${token}`);
  assert.equal(inexistente.status, 404);
});

test('PUT /socios: modifica el socio indicado en el body', async () => {
  const creado = await crearSocio();

  const res = await request(app)
    .put('/socios')
    .set('Authorization', `Bearer ${token}`)
    .send({ id: creado.body.socio._id, tipo: 'general', activo: false });

  assert.equal(res.status, 200);
  assert.equal(res.body.msg, 'Socio modificado');
  assert.equal(res.body.socio.tipo, 'general');
  assert.equal(res.body.socio.activo, false);
});

test('DELETE /socios/:id: borra y devuelve 204', async () => {
  const creado = await crearSocio();
  const id = creado.body.socio._id;

  const res = await request(app).delete(`/socios/${id}`).set('Authorization', `Bearer ${token}`);
  assert.equal(res.status, 204);

  const comprobacion = await request(app)
    .get(`/socios/${id}`)
    .set('Authorization', `Bearer ${token}`);
  assert.equal(comprobacion.status, 404);
});
