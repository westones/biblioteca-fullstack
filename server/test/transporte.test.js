// Suite de transporte y errores: lo que no depende de un recurso concreto.
import './helpers/setupEnv.js';
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/appTest.js';
import { conectar, desconectar } from './helpers/testDb.js';
import { crearUsuario } from './helpers/auth.js';

before(conectar);
after(desconectar);

test('payload mayor de 10 KB devuelve 413', async () => {
  const res = await request(app)
    .post('/api/auth/register')
    .send({ username: 'x'.repeat(20000), email: 'grande@example.com', password: 'Abcdef123' });

  assert.equal(res.status, 413);
  assert.equal(res.body.msg, 'El cuerpo de la petición es demasiado grande');
});

test('operadores de Mongo en el body devuelven 400', async () => {
  const { token } = await crearUsuario({ username: 'op_uno', email: 'op@example.com' });

  const res = await request(app)
    .put('/libros')
    .set('Authorization', `Bearer ${token}`)
    .send({ id: '64b7f3c2f1a2b3c4d5e6f7a8', $set: { titulo: 'inyectado' } });

  assert.equal(res.status, 400);
  assert.equal(res.body.msg, 'No se permiten operadores de Mongo en el body');
});

test('una ruta desconocida devuelve 404 con método y ruta', async () => {
  const res = await request(app).get('/no-existe');

  assert.equal(res.status, 404);
  assert.equal(res.body.msg, 'Ruta no encontrada: GET /no-existe');
});
