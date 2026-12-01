// Permisos de socios: 401 sin sesión, 403 para usuario normal y sin escalada de rol.
import './helpers/setupEnv.js';
import test, { before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/appTest.js';
import { conectar, limpiar, desconectar } from './helpers/testDb.js';
import { crearUsuario } from './helpers/auth.js';

const MENSAJE_403 = 'No tienes permisos para esta acción';
const socio = {
  nombre: 'Marta',
  apellidos: 'Sanz Gil',
  email: 'marta@example.com',
  telefono: '600123456',
  tipo: 'estudiante',
};

let admin;
let lector;

before(conectar);
beforeEach(async () => {
  await limpiar();
  admin = await crearUsuario({
    username: 'perm_admin',
    email: 'perm_admin@example.com',
    role: 'admin',
  });
  lector = await crearUsuario({
    username: 'perm_lector',
    email: 'perm_lector@example.com',
  });
});
after(desconectar);

const auth = (usuario) => ({ Authorization: `Bearer ${usuario.token}` });

for (const [metodo, ruta, cuerpo] of [
  ['get', '/socios', undefined],
  ['get', '/socios/64b7f3c2f1a2b3c4d5e6f7a8', undefined],
  ['post', '/socios', socio],
  ['put', '/socios', { id: '64b7f3c2f1a2b3c4d5e6f7a8', tipo: 'general' }],
  ['delete', '/socios/64b7f3c2f1a2b3c4d5e6f7a8', undefined],
]) {
  test(`${metodo.toUpperCase()} ${ruta}: sin token devuelve 401`, async () => {
    const peticion = request(app)[metodo](ruta);
    const res = cuerpo === undefined ? await peticion : await peticion.send(cuerpo);
    assert.equal(res.status, 401);
  });

  test(`${metodo.toUpperCase()} ${ruta}: un usuario normal devuelve 403`, async () => {
    const peticion = request(app)[metodo](ruta).set(auth(lector));
    const res = cuerpo === undefined ? await peticion : await peticion.send(cuerpo);
    assert.equal(res.status, 403);
    assert.equal(res.body.msg, MENSAJE_403);
  });
}

test('el admin gestiona socios y el lector no ve el listado', async () => {
  const creado = await request(app).post('/socios').set(auth(admin)).send(socio);
  assert.equal(creado.status, 201);

  const listado = await request(app).get('/socios').set(auth(admin));
  assert.equal(listado.status, 200);
  assert.equal(listado.body.meta.total, 1);

  const vetado = await request(app).get('/socios').set(auth(lector));
  assert.equal(vetado.status, 403);
});

test('register: no se puede auto-asignar el rol admin', async () => {
  const alta = await request(app)
    .post('/api/auth/register')
    .send({
      username: 'listo',
      email: 'listo@example.com',
      password: 'Abcdef123',
      role: 'admin',
    });
  assert.equal(alta.status, 201);
  assert.equal(alta.body.user.role, 'user');

  const sesion = await request(app)
    .post('/api/auth/login')
    .send({ email: 'listo@example.com', password: 'Abcdef123' });
  assert.equal(sesion.status, 200);
  assert.equal(sesion.body.user.role, 'user');

  const socios = await request(app)
    .get('/socios')
    .set({ Authorization: `Bearer ${sesion.body.token}` });
  assert.equal(socios.status, 403);
});
