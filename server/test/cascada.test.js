// Prueba de integración del borrado en cascada.
// Necesita un replica set: las transacciones no funcionan en un mongod standalone.
import './helpers/setupEnv.js';
import test, { before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import app from '../src/appTest.js';
import { crearUsuario } from './helpers/auth.js';

let replSet;

before(async () => {
  replSet = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
  await mongoose.connect(replSet.getUri());
});

beforeEach(async () => {
  const { collections } = mongoose.connection;
  await Promise.all(Object.values(collections).map((coleccion) => coleccion.deleteMany({})));
});

after(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
  if (replSet) await replSet.stop();
});

test('DELETE /libros/:id/cascada: borra el libro y sus préstamos', async () => {
  const { token } = await crearUsuario({
    username: 'cascada',
    email: 'cascada@example.com',
    role: 'admin',
  });
  const auth = { Authorization: `Bearer ${token}` };

  const libro = await request(app).post('/libros').set(auth).send({
    titulo: 'Cien años de soledad',
    autor: 'Gabriel García Márquez',
  });
  const socio = await request(app).post('/socios').set(auth).send({
    nombre: 'Elena',
    email: 'elena@example.com',
  });
  const prestamo = await request(app).post('/prestamos').set(auth).send({
    libro: libro.body.libro._id,
    socio: socio.body.socio._id,
  });
  assert.equal(prestamo.status, 201);

  const borrado = await request(app)
    .delete(`/libros/${libro.body.libro._id}/cascada`)
    .set(auth);

  assert.equal(borrado.status, 200);
  assert.equal(borrado.body.msg, 'Libro y sus préstamos borrados');
  assert.equal(borrado.body.prestamosBorrados, 1);

  const libroDespues = await request(app).get(`/libros/${libro.body.libro._id}`);
  assert.equal(libroDespues.status, 404);

  const prestamos = await request(app)
    .get(`/prestamos?socio=${socio.body.socio._id}`)
    .set(auth);
  assert.equal(prestamos.status, 200);
  assert.equal(prestamos.body.meta.total, 0);
});

test('DELETE /libros/:id/cascada: un id inexistente devuelve 404', async () => {
  const { token } = await crearUsuario({ username: 'cascada2', email: 'cascada2@example.com' });

  const res = await request(app)
    .delete('/libros/64b7f1c2a1b2c3d4e5f60718/cascada')
    .set('Authorization', `Bearer ${token}`);

  assert.equal(res.status, 404);
  assert.equal(res.body.msg, 'Libro no encontrado');
});
