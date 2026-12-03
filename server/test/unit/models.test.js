// Pruebas unitarias de los esquemas: validan sin conectarse a MongoDB.
import test from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import { Libro } from '../../src/models/Libro.js';
import { Socio } from '../../src/models/Socio.js';
import { User } from '../../src/models/User.js';
import { Prestamo } from '../../src/models/Prestamo.js';

const errores = async (doc) => {
  try {
    await doc.validate();
    return {};
  } catch (error) {
    if (!(error instanceof mongoose.Error.ValidationError)) throw error;
    return error.errors;
  }
};

test('Libro: exige título y autor', async () => {
  const err = await errores(new Libro({}));
  assert.ok(err.titulo);
  assert.ok(err.autor);
});

test('Libro: título y autor tienen longitud mínima', async () => {
  const err = await errores(new Libro({ titulo: 'A', autor: 'B' }));
  assert.ok(err.titulo);
  assert.ok(err.autor);
});

test('Libro: el género debe estar en la lista', async () => {
  const base = { titulo: 'Un libro', autor: 'Una autora' };
  assert.ok((await errores(new Libro({ ...base, genero: 'terror' }))).genero);
  assert.deepEqual(await errores(new Libro({ ...base, genero: 'novela' })), {});
});

test('Libro: el año no puede ser futuro y las páginas positivas', async () => {
  const futuro = new Date().getFullYear() + 1;
  const err = await errores(
    new Libro({ titulo: 'Un libro', autor: 'Una autora', anioPublicacion: futuro, paginas: 0 })
  );
  assert.ok(err.anioPublicacion);
  assert.ok(err.paginas);
});

test('Libro: el ISBN debe tener 10 o 13 dígitos', async () => {
  const base = { titulo: 'Un libro', autor: 'Una autora' };
  assert.ok((await errores(new Libro({ ...base, isbn: '123' }))).isbn);
  assert.deepEqual(await errores(new Libro({ ...base, isbn: '9780307474728' })), {});
});

test('Libro: un documento válido no tiene errores y disponible es true', async () => {
  const libro = new Libro({ titulo: 'Un libro', autor: 'Una autora' });
  assert.deepEqual(await errores(libro), {});
  assert.equal(libro.disponible, true);
});

test('Socio: normaliza el email a minúsculas y sin espacios', () => {
  const socio = new Socio({ nombre: 'Ana', email: '  ANA@EXAMPLE.COM ' });
  assert.equal(socio.email, 'ana@example.com');
});

test('Socio: rechaza un email con formato incorrecto', async () => {
  assert.ok((await errores(new Socio({ nombre: 'Ana', email: 'ana' }))).email);
});

test('Socio: el tipo debe estar en la lista', async () => {
  const base = { nombre: 'Ana', email: 'ana@example.com' };
  assert.ok((await errores(new Socio({ ...base, tipo: 'alumno' }))).tipo);
  assert.deepEqual(await errores(new Socio({ ...base, tipo: 'estudiante' })), {});
});

test('Socio: el teléfono debe tener entre 9 y 15 dígitos', async () => {
  const base = { nombre: 'Ana', email: 'ana@example.com' };
  assert.ok((await errores(new Socio({ ...base, telefono: '123' }))).telefono);
  assert.deepEqual(await errores(new Socio({ ...base, telefono: '+34600111222' })), {});
});

test('User: la contraseña exige mayúscula, minúscula y número', async () => {
  const base = { username: 'ana', email: 'ana@example.com' };
  assert.ok((await errores(new User({ ...base, password: 'abcdefgh' }))).password);
  assert.deepEqual(await errores(new User({ ...base, password: 'Abcdef12' })), {});
});

test('User: el username solo admite minúsculas, números y guion bajo', async () => {
  const base = { email: 'ana@example.com', password: 'Abcdef12' };
  assert.ok((await errores(new User({ ...base, username: 'Ana Lopez' }))).username);
  assert.deepEqual(await errores(new User({ ...base, username: 'ana_lopez2' })), {});
});

test('User: toJSON nunca devuelve el password', () => {
  const user = new User({ username: 'ana', email: 'ana@example.com', password: 'Abcdef12' });
  const json = user.toJSON();
  assert.equal(json.password, undefined);
  assert.equal(json.__v, undefined);
  assert.equal(json.email, 'ana@example.com');
});

test('Prestamo: libro y socio son obligatorios', async () => {
  const err = await errores(new Prestamo({}));
  assert.ok(err.libro);
  assert.ok(err.socio);
});

test('Prestamo: con ids válidos no hay errores', async () => {
  const prestamo = new Prestamo({
    libro: new mongoose.Types.ObjectId(),
    socio: new mongoose.Types.ObjectId(),
  });
  assert.deepEqual(await errores(prestamo), {});
});
