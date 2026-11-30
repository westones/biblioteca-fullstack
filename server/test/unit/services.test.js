// Pruebas unitarias de los servicios: los modelos se sustituyen por mocks.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Libro } from '../../src/models/Libro.js';
import { Socio } from '../../src/models/Socio.js';
import { User } from '../../src/models/User.js';
import * as libroService from '../../src/services/libroService.js';
import * as socioService from '../../src/services/socioService.js';
import * as authService from '../../src/services/authService.js';

const cadena = (datos) => ({
  sort() {
    return this;
  },
  skip() {
    return this;
  },
  limit: async () => datos,
});

test('libroService.getAll: aplica paginación, filtros y devuelve el total', async (t) => {
  let filtroRecibido;
  t.mock.method(Libro, 'countDocuments', async () => 25);
  t.mock.method(Libro, 'find', (filtro) => {
    filtroRecibido = filtro;
    return cadena([{ titulo: 'Uno' }]);
  });

  const res = await libroService.getAll({
    page: '2',
    limit: '10',
    q: 'eco',
    genero: 'novela',
    disponible: 'true',
    anioPublicacion: '1980',
  });

  assert.equal(res.total, 25);
  assert.equal(res.page, 2);
  assert.equal(res.limit, 10);
  assert.deepEqual(res.data, [{ titulo: 'Uno' }]);
  assert.equal(filtroRecibido.genero, 'novela');
  assert.equal(filtroRecibido.disponible, true);
  assert.equal(filtroRecibido.anioPublicacion, 1980);
  assert.equal(filtroRecibido.titulo.test('ECOS'), true);
});

test('libroService.getAll: sin filtros deja el objeto de consulta vacío', async (t) => {
  let filtroRecibido;
  t.mock.method(Libro, 'countDocuments', async () => 0);
  t.mock.method(Libro, 'find', (filtro) => {
    filtroRecibido = filtro;
    return cadena([]);
  });

  await libroService.getAll({});

  assert.deepEqual(filtroRecibido, {});
});

test('libroService.update: usa returnDocument after y valida', async (t) => {
  t.mock.method(Libro, 'findByIdAndUpdate', async (id, datos) => ({ _id: id, ...datos }));

  const res = await libroService.update('64b7f1c2a1b2c3d4e5f60718', { titulo: 'Nuevo' });

  assert.equal(res.titulo, 'Nuevo');
  const llamada = Libro.findByIdAndUpdate.mock.calls[0].arguments;
  assert.deepEqual(llamada[2], { returnDocument: 'after', runValidators: true });
});

test('libroService.remove: delega en findByIdAndDelete', async (t) => {
  t.mock.method(Libro, 'findByIdAndDelete', async (id) => ({ _id: id }));

  const res = await libroService.remove('64b7f1c2a1b2c3d4e5f60718');

  assert.ok(res._id);
  assert.equal(Libro.findByIdAndDelete.mock.calls.length, 1);
});

test('socioService.create: delega en el modelo', async (t) => {
  t.mock.method(Socio, 'create', async (datos) => ({ _id: 'nuevo', ...datos }));

  const res = await socioService.create({ nombre: 'Ana', email: 'ana@example.com' });

  assert.equal(res._id, 'nuevo');
  assert.equal(res.nombre, 'Ana');
});

test('authService.findByEmail: pide el password, que por defecto está oculto', async (t) => {
  const user = { email: 'ana@example.com', password: 'hash' };
  let selectRecibido;
  t.mock.method(User, 'findOne', () => ({
    select: async (campos) => {
      selectRecibido = campos;
      return user;
    },
  }));

  const res = await authService.findByEmail('ana@example.com');

  assert.equal(res, user);
  assert.equal(selectRecibido, '+password');
});
