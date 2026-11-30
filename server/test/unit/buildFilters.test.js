// Pruebas unitarias de los filtros: solo se construye el objeto de consulta.
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildFilters, escapeRegex } from '../../src/utils/buildFilters.js';

test('escapeRegex: escapa los caracteres especiales', () => {
  assert.equal(escapeRegex('a.b*'), 'a\\.b\\*');
  assert.equal(escapeRegex('(x)[y]'), '\\(x\\)\\[y\\]');
});

test('buildFilters: la búsqueda de texto es un regex insensible a mayúsculas', () => {
  const filtro = buildFilters({ q: 'eco' }, { textField: 'titulo' });

  assert.ok(filtro.titulo instanceof RegExp);
  assert.equal(filtro.titulo.source, 'eco');
  assert.equal(filtro.titulo.flags, 'i');
  assert.equal(filtro.titulo.test('El Nombre de la Rosa'), false);
  assert.equal(filtro.titulo.test('ECOS'), true);
});

test('buildFilters: los caracteres especiales no rompen la búsqueda', () => {
  const filtro = buildFilters({ q: 'a.b*' }, { textField: 'titulo' });
  assert.equal(filtro.titulo.test('a.b*'), true);
});

test('buildFilters: solo copia los campos permitidos y no vacíos', () => {
  const filtro = buildFilters(
    { genero: 'novela', tipo: 'profesor', activo: '', q: '' },
    { textField: 'titulo', fields: ['genero'] }
  );

  assert.deepEqual(filtro, { genero: 'novela' });
});

test('buildFilters: sin filtros devuelve un objeto vacío', () => {
  assert.deepEqual(buildFilters({}, { textField: 'titulo' }), {});
});
