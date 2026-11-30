// Pruebas unitarias de la paginación: sin servidor y sin base de datos.
import test from 'node:test';
import assert from 'node:assert/strict';
import { getPagination, buildPagination } from '../../src/utils/pagination.js';

test('getPagination: valores por defecto', () => {
  assert.deepEqual(getPagination({}), { page: 1, limit: 20, skip: 0 });
});

test('getPagination: convierte los valores de la query', () => {
  assert.deepEqual(getPagination({ page: '3', limit: '10' }), { page: 3, limit: 10, skip: 20 });
});

test('getPagination: corrige page y limit fuera de rango', () => {
  assert.deepEqual(getPagination({ page: '0', limit: '500' }), { page: 1, limit: 100, skip: 0 });
  // limit 0 se considera vacío y vuelve al valor por defecto
  assert.deepEqual(getPagination({ page: '-4', limit: '0' }), { page: 1, limit: 20, skip: 0 });
});

test('getPagination: ignora valores no numéricos', () => {
  assert.deepEqual(getPagination({ page: 'abc', limit: 'xyz' }), { page: 1, limit: 20, skip: 0 });
});

test('buildPagination: meta y links con filtros', () => {
  const req = { query: { q: 'eco' }, baseUrl: '', path: '/libros' };
  const res = buildPagination(req, 25, 2, 10);

  assert.deepEqual(res.meta, {
    total: 25,
    page: 2,
    limit: 10,
    totalPages: 3,
    hasPrev: true,
    hasNext: true,
  });
  assert.equal(res.links.self, '/libros?q=eco&page=2&limit=10');
  assert.equal(res.links.first, '/libros?q=eco&page=1&limit=10');
  assert.equal(res.links.prev, '/libros?q=eco&page=1&limit=10');
  assert.equal(res.links.next, '/libros?q=eco&page=3&limit=10');
  assert.equal(res.links.last, '/libros?q=eco&page=3&limit=10');
});

test('buildPagination: primera página y última página', () => {
  const req = { query: {}, baseUrl: '/api', path: '/socios' };

  const primera = buildPagination(req, 10, 1, 5);
  assert.equal(primera.meta.hasPrev, false);
  assert.equal(primera.meta.hasNext, true);
  assert.equal(primera.links.prev, null);

  const ultima = buildPagination(req, 10, 2, 5);
  assert.equal(ultima.meta.hasPrev, true);
  assert.equal(ultima.meta.hasNext, false);
  assert.equal(ultima.links.next, null);
  assert.equal(ultima.links.self, '/api/socios?page=2&limit=5');
});

test('buildPagination: una colección vacía tiene una página', () => {
  const res = buildPagination({ query: {}, baseUrl: '', path: '/x' }, 0, 1, 20);
  assert.equal(res.meta.totalPages, 1);
  assert.equal(res.meta.hasNext, false);
});
