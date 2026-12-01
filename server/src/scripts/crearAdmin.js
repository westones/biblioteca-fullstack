import { connectDB, disconnectDB } from '../config/db.js';
import { logger } from '../config/logger.js';
import { User } from '../models/User.js';

const username = process.env.ADMIN_USERNAME?.trim();
const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;

if (!username || !email || !password) {
  logger.error('Faltan ADMIN_USERNAME, ADMIN_EMAIL o ADMIN_PASSWORD');
  process.exit(1);
}

// Crea el administrador o promueve a uno que ya exista, sin tocar su contraseña.
const crearAdmin = async () => {
  await connectDB();

  const existente = await User.findOne({ email });

  if (existente) {
    existente.role = 'admin';
    await existente.save();
    logger.info(`El usuario ${email} ahora es administrador`);
  } else {
    await User.create({ username, email, password, role: 'admin' });
    logger.info(`Administrador ${email} creado`);
  }

  await disconnectDB();
  process.exit(0);
};

crearAdmin().catch(async (err) => {
  logger.error('No se pudo crear el administrador', { error: err.message });
  await disconnectDB().catch(() => {});
  process.exit(1);
});
