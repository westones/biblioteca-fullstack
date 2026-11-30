import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';

// Un mongod en memoria por fichero de test: sin Atlas y sin dejar datos.
let mongod;

export const conectar = async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
};

// Vacía todas las colecciones entre tests para que no se arrastren documentos
export const limpiar = async () => {
  const { collections } = mongoose.connection;
  await Promise.all(Object.values(collections).map((coleccion) => coleccion.deleteMany({})));
};

export const desconectar = async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
  if (mongod) await mongod.stop();
};
