import request from 'supertest';
import app from '../../src/appTest.js';
import { User } from '../../src/models/User.js';

// Registra un usuario y devuelve un token con el rol pedido.
export const crearUsuario = async ({
  username = 'usuario',
  email = 'usuario@example.com',
  password = 'Abcdef123',
  role = 'user',
} = {}) => {
  const registro = await request(app).post('/api/auth/register').send({ username, email, password });
  if (registro.status !== 201) {
    throw new Error(`No se pudo registrar ${email}: ${registro.status} ${JSON.stringify(registro.body)}`);
  }

  if (role !== 'user') await User.updateOne({ email }, { role });

  const login = await request(app).post('/api/auth/login').send({ email, password });
  if (login.status !== 200) {
    throw new Error(`No se pudo iniciar sesión ${email}: ${login.status}`);
  }

  return { token: login.body.token, id: login.body.user._id, email, password, username };
};
