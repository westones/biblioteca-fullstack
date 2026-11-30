// Pruebas unitarias de los middlewares: se usan req/res falsos o una app mínima.
import './../helpers/setupEnv.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';
import { body } from 'express-validator';
import { rejectOperators } from '../../src/middlewares/rejectOperators.js';
import { authorizeOwnOrAdmin } from '../../src/middlewares/authorizeOwnOrAdmin.js';
import { errorHandler } from '../../src/middlewares/errorHandler.js';
import { validate } from '../../src/middlewares/validate.js';
import { asyncHandler } from '../../src/utils/asyncHandler.js';
import { ApiError } from '../../src/utils/ApiError.js';

const respuesta = () => {
  const res = {
    statusCode: 200,
    body: undefined,
    status(codigo) {
      this.statusCode = codigo;
      return this;
    },
    json(cuerpo) {
      this.body = cuerpo;
      return this;
    },
  };
  return res;
};

test('rejectOperators: deja pasar un body normal', () => {
  let llamado = false;
  rejectOperators({ body: { titulo: 'Un libro' } }, {}, (err) => {
    llamado = true;
    assert.equal(err, undefined);
  });
  assert.equal(llamado, true);
});

test('rejectOperators: rechaza operadores de Mongo, también anidados', () => {
  for (const body of [{ $set: { titulo: 'x' } }, { datos: { $unset: { titulo: '' } } }]) {
    let capturado;
    rejectOperators({ body }, {}, (err) => {
      capturado = err;
    });
    assert.ok(capturado instanceof ApiError);
    assert.equal(capturado.status, 400);
    assert.equal(capturado.message, 'No se permiten operadores de Mongo en el body');
  }
});

test('authorizeOwnOrAdmin: permite al propio usuario', () => {
  let llamado = false;
  const req = { user: { _id: { toString: () => 'abc' }, role: 'user' }, params: { id: 'abc' } };
  authorizeOwnOrAdmin(req, {}, (err) => {
    llamado = true;
    assert.equal(err, undefined);
  });
  assert.equal(llamado, true);
});

test('authorizeOwnOrAdmin: bloquea a un usuario normal sobre otro recurso', () => {
  let capturado;
  const req = { user: { _id: { toString: () => 'abc' }, role: 'user' }, params: { id: 'otro' } };
  authorizeOwnOrAdmin(req, {}, (err) => {
    capturado = err;
  });
  assert.ok(capturado instanceof ApiError);
  assert.equal(capturado.status, 403);
});

test('authorizeOwnOrAdmin: el admin puede tocar cualquier recurso', () => {
  let llamado = false;
  const req = { user: { _id: { toString: () => 'abc' }, role: 'admin' }, params: { id: 'otro' } };
  authorizeOwnOrAdmin(req, {}, (err) => {
    llamado = true;
    assert.equal(err, undefined);
  });
  assert.equal(llamado, true);
});

test('asyncHandler: resuelve sin llamar a next', async () => {
  let llamado = false;
  await asyncHandler(async () => {})({ }, {}, () => {
    llamado = true;
  });
  assert.equal(llamado, false);
});

test('asyncHandler: pasa el rechazo a next', async () => {
  const fallo = new Error('boom');
  let capturado;
  await asyncHandler(async () => {
    throw fallo;
  })({}, {}, (err) => {
    capturado = err;
  });
  assert.equal(capturado, fallo);
});

test('errorHandler: responde con el código y el mensaje de ApiError', () => {
  const res = respuesta();
  errorHandler(new ApiError(404, 'Libro no encontrado'), { method: 'GET', originalUrl: '/libros/1' }, res, () => {});
  assert.equal(res.statusCode, 404);
  assert.equal(res.body.msg, 'Libro no encontrado');
});

test('errorHandler: traduce los errores de validación de Mongoose a 400', () => {
  const res = respuesta();
  const err = {
    name: 'ValidationError',
    errors: { titulo: { path: 'titulo', message: 'El título es obligatorio' } },
  };
  errorHandler(err, { method: 'POST', originalUrl: '/libros' }, res, () => {});
  assert.equal(res.statusCode, 400);
  assert.equal(res.body.msg, 'Error de validación');
  assert.deepEqual(res.body.errors, [{ campo: 'titulo', mensaje: 'El título es obligatorio' }]);
});

test('errorHandler: un 500 no filtra el mensaje interno', () => {
  const res = respuesta();
  errorHandler(new Error('fallo interno con datos'), { method: 'GET', originalUrl: '/x' }, res, () => {});
  assert.equal(res.statusCode, 500);
  assert.equal(res.body.msg, 'Error interno del servidor');
});

test('validate: deja pasar un body válido', async () => {
  const app = express();
  app.use(express.json());
  app.post('/x', body('nombre').trim().notEmpty().withMessage('Falta el nombre'), validate, (req, res) => {
    res.json({ ok: true });
  });
  app.use((err, req, res, next) => res.status(err.status ?? 500).json({ msg: err.message, errors: err.errors }));

  const res = await request(app).post('/x').send({ nombre: 'Ana' });
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, { ok: true });
});

test('validate: devuelve 400 con el campo que falla', async () => {
  const app = express();
  app.use(express.json());
  app.post('/x', body('nombre').trim().notEmpty().withMessage('Falta el nombre'), validate, (req, res) => {
    res.json({ ok: true });
  });
  app.use((err, req, res, next) => res.status(err.status ?? 500).json({ msg: err.message, errors: err.errors }));

  const res = await request(app).post('/x').send({});
  assert.equal(res.status, 400);
  assert.equal(res.body.msg, 'Error de validación');
  assert.deepEqual(res.body.errors, [{ campo: 'nombre', mensaje: 'Falta el nombre' }]);
});
