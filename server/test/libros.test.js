// Suite de libros: CRUD, validación y paginación.
import './helpers/setupEnv.js';
import test, { before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/appTest.js';
import { conectar, limpiar, desconectar } from './helpers/testDb.js';
import { crearUsuario } from './helpers/auth.js';

const libro = {
  titulo: 'El nombre de la rosa',
  autor: 'Umberto Eco',
  isbn: '9780151446476',
  genero: 'novela',
  anioPublicacion: 1980,
  paginas: 512,
};

let token;

before(conectar);
beforeEach(async () => {
  await limpiar();
  ({ token } = await crearUsuario({ username: 'bib_uno', email: 'bib@example.com' }));
});
after(desconectar);

const crearLibro = (datos = libro) =>
  request(app).post('/libros').set('Authorization', `Bearer ${token}`).send(datos);

test('POST /libros: sin token devuelve 401', async () => {
  const res = await request(app).post('/libros').send(libro);
  assert.equal(res.status, 401);
  assert.equal(res.body.msg, 'Token no proporcionado');
});

test('POST /libros: crea el libro y devuelve 201', async () => {
  const res = await crearLibro();

  assert.equal(res.status, 201);
  assert.equal(res.body.msg, 'Libro insertado');
  assert.ok(res.body.libro._id);
  assert.equal(res.body.libro.titulo, libro.titulo);
  assert.equal(res.body.libro.disponible, true);
});

test('POST /libros: datos inválidos devuelven 400 con los campos', async () => {
  const res = await crearLibro({ ...libro, titulo: '', isbn: '123', anioPublicacion: 3000 });

  assert.equal(res.status, 400);
  assert.equal(res.body.msg, 'Error de validación');
  const campos = res.body.errors.map((e) => e.campo);
  assert.ok(campos.includes('titulo'));
  assert.ok(campos.includes('isbn'));
  assert.ok(campos.includes('anioPublicacion'));
});

test('GET /libros: devuelve meta, links y data paginados', async () => {
  await crearLibro();
  await crearLibro({ ...libro, titulo: 'Rayuela', isbn: '9788437604572' });

  const res = await request(app).get('/libros?page=1&limit=1&sort=asc');

  assert.equal(res.status, 200);
  assert.equal(res.body.meta.total, 2);
  assert.equal(res.body.meta.page, 1);
  assert.equal(res.body.meta.limit, 1);
  assert.equal(res.body.meta.totalPages, 2);
  assert.equal(res.body.data.length, 1);
  assert.equal(res.body.data[0].titulo, 'El nombre de la rosa');
  assert.equal(res.body.links.next, '/libros/?page=2&limit=1&sort=asc');
});

test('GET /libros/:id: devuelve el libro y 404 si no existe', async () => {
  const creado = await crearLibro();

  const encontrado = await request(app).get(`/libros/${creado.body.libro._id}`);
  assert.equal(encontrado.status, 200);
  assert.equal(encontrado.body.titulo, libro.titulo);

  const inexistente = await request(app).get('/libros/64b7f3c2f1a2b3c4d5e6f7a8');
  assert.equal(inexistente.status, 404);
  assert.equal(inexistente.body.msg, 'Libro no encontrado');

  const invalido = await request(app).get('/libros/123');
  assert.equal(invalido.status, 400);
  assert.equal(invalido.body.msg, 'Error de validación');
});

test('PUT /libros: modifica el libro indicado en el body', async () => {
  const creado = await crearLibro();

  const res = await request(app)
    .put('/libros')
    .set('Authorization', `Bearer ${token}`)
    .send({ id: creado.body.libro._id, paginas: 600, disponible: false });

  assert.equal(res.status, 200);
  assert.equal(res.body.msg, 'Libro modificado');
  assert.equal(res.body.libro.paginas, 600);
  assert.equal(res.body.libro.disponible, false);
});

test('DELETE /libros/:id: borra y devuelve 204', async () => {
  const creado = await crearLibro();
  const id = creado.body.libro._id;

  const res = await request(app).delete(`/libros/${id}`).set('Authorization', `Bearer ${token}`);
  assert.equal(res.status, 204);

  const comprobacion = await request(app).get(`/libros/${id}`);
  assert.equal(comprobacion.status, 404);
});

test('DELETE /libros/:id: un libro inexistente devuelve 404', async () => {
  const res = await request(app)
    .delete('/libros/64b7f3c2f1a2b3c4d5e6f7a8')
    .set('Authorization', `Bearer ${token}`);

  assert.equal(res.status, 404);
  assert.equal(res.body.msg, 'Libro no encontrado');
});
