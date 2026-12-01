// Suite de préstamos: creación, validación y listado con populate.
import './helpers/setupEnv.js';
import test, { before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/appTest.js';
import { conectar, limpiar, desconectar } from './helpers/testDb.js';
import { crearUsuario } from './helpers/auth.js';
import { Libro } from '../src/models/Libro.js';
import { Socio } from '../src/models/Socio.js';

let token;
let tokenLector;
let libroId;
let socioId;

before(conectar);
beforeEach(async () => {
  await limpiar();
  ({ token } = await crearUsuario({
    username: 'pre_admin',
    email: 'pre_admin@example.com',
    role: 'admin',
  }));
  ({ token: tokenLector } = await crearUsuario({
    username: 'pre_lector',
    email: 'pre_lector@example.com',
  }));

  const libro = await Libro.create({ titulo: 'La sombra del viento', autor: 'Carlos Ruiz Zafón' });
  const socio = await Socio.create({ nombre: 'Elena', email: 'elena@example.com' });
  libroId = libro._id.toString();
  socioId = socio._id.toString();
});
after(desconectar);

const crearPrestamo = (datos) =>
  request(app).post('/prestamos').set('Authorization', `Bearer ${token}`).send(datos);

test('POST /prestamos: sin token devuelve 401', async () => {
  const res = await request(app).post('/prestamos').send({ libro: libroId, socio: socioId });
  assert.equal(res.status, 401);
});

test('POST /prestamos: crea el préstamo con 201', async () => {
  const res = await crearPrestamo({ libro: libroId, socio: socioId });

  assert.equal(res.status, 201);
  assert.equal(res.body.msg, 'Préstamo insertado');
  assert.equal(res.body.prestamo.libro, libroId);
  assert.equal(res.body.prestamo.devuelto, false);
});

test('POST /prestamos: ids inválidos devuelven 400', async () => {
  const res = await crearPrestamo({ libro: '123', socio: socioId });

  assert.equal(res.status, 400);
  assert.ok(res.body.errors.some((e) => e.campo === 'libro'));
});

test('POST /prestamos: faltan campos obligatorios y devuelve 400', async () => {
  const res = await crearPrestamo({});

  assert.equal(res.status, 400);
  const campos = res.body.errors.map((e) => e.campo);
  assert.ok(campos.includes('libro'));
  assert.ok(campos.includes('socio'));
});

test('GET /prestamos: sin token devuelve 401', async () => {
  const res = await request(app).get('/prestamos');
  assert.equal(res.status, 401);
});

test('GET /prestamos: un usuario normal devuelve 403', async () => {
  const res = await request(app)
    .get('/prestamos')
    .set('Authorization', `Bearer ${tokenLector}`);
  assert.equal(res.status, 403);
});

test('GET /prestamos: lista con libro y socio poblados', async () => {
  await crearPrestamo({ libro: libroId, socio: socioId });

  const res = await request(app)
    .get(`/prestamos?socio=${socioId}`)
    .set('Authorization', `Bearer ${token}`);

  assert.equal(res.status, 200);
  assert.equal(res.body.meta.total, 1);
  assert.equal(res.body.data[0].libro.titulo, 'La sombra del viento');
  assert.equal(res.body.data[0].socio.nombre, 'Elena');
});

test('GET /prestamos: filtra por devuelto=false', async () => {
  await crearPrestamo({ libro: libroId, socio: socioId });
  const auth = { Authorization: `Bearer ${token}` };

  const pendientes = await request(app).get('/prestamos?devuelto=false').set(auth);
  assert.equal(pendientes.body.meta.total, 1);

  const devueltos = await request(app).get('/prestamos?devuelto=true').set(auth);
  assert.equal(devueltos.body.meta.total, 0);
});
