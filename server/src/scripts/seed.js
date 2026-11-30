import { faker } from '@faker-js/faker';
import { connectDB, disconnectDB } from '../config/db.js';
import { logger } from '../config/logger.js';
import { Libro } from '../models/Libro.js';
import { Socio } from '../models/Socio.js';
import { Prestamo } from '../models/Prestamo.js';

// Número de documentos por colección (libros y socios). Los préstamos se calculan aparte.
const TOTAL = Number(process.env.SEED_COUNT) || 200;
const TOTAL_PRESTAMOS = Math.round(TOTAL * 1.5);

const GENEROS = ['novela', 'ensayo', 'poesía', 'teatro', 'infantil', 'ciencia ficción', 'fantasía', 'historia'];
const TIPOS = ['estudiante', 'profesor', 'general'];

const anioActual = new Date().getFullYear();

const generarLibros = () =>
  Array.from({ length: TOTAL }, (_, i) => ({
    // ISBN de 13 dígitos únicos: 9780000000000 + i
    isbn: String(9780000000000 + i),
    titulo: faker.book.title(),
    autor: faker.book.author(),
    genero: faker.helpers.arrayElement(GENEROS),
    anioPublicacion: faker.number.int({ min: 1900, max: anioActual }),
    paginas: faker.number.int({ min: 50, max: 1200 }),
    disponible: faker.datatype.boolean(),
    fechaAlta: faker.date.past({ years: 5 }),
  }));

const generarSocios = () =>
  Array.from({ length: TOTAL }, (_, i) => ({
    nombre: faker.person.firstName(),
    apellidos: faker.person.lastName(),
    // Email, teléfono y código únicos para no chocar con los índices unique
    email: `socio${i}@biblioteca.test`,
    telefono: String(600000000 + i),
    fechaNacimiento: faker.date.birthdate({ min: 18, max: 80, mode: 'age' }),
    tipo: faker.helpers.arrayElement(TIPOS),
    activo: faker.datatype.boolean(),
    codigoSocio: `SOC-${i}`,
  }));

const generarPrestamos = (libros, socios) => {
  const ahora = new Date();
  return Array.from({ length: TOTAL_PRESTAMOS }, () => {
    const libro = faker.helpers.arrayElement(libros);
    const socio = faker.helpers.arrayElement(socios);
    const fechaPrestamo = faker.date.past({ years: 2 });
    const devuelto = faker.datatype.boolean();

    return {
      libro: libro._id,
      socio: socio._id,
      fechaPrestamo,
      fechaDevolucion: devuelto
        ? faker.date.between({ from: fechaPrestamo, to: ahora })
        : undefined,
      devuelto,
    };
  });
};

const seed = async () => {
  try {
    await connectDB();

    // Limpiamos las colecciones antes de rellenarlas
    await Promise.all([
      Libro.deleteMany({}),
      Socio.deleteMany({}),
      Prestamo.deleteMany({}),
    ]);
    logger.info('Colecciones vaciadas antes de la siembra');

    const libros = await Libro.insertMany(generarLibros());
    logger.info(`Libros insertados: ${libros.length}`);

    const socios = await Socio.insertMany(generarSocios());
    logger.info(`Socios insertados: ${socios.length}`);

    const prestamos = await Prestamo.insertMany(generarPrestamos(libros, socios));
    logger.info(`Préstamos insertados: ${prestamos.length}`);

    await disconnectDB();
    process.exit(0);
  } catch (err) {
    logger.error('Error durante la siembra de datos', { error: err.message, stack: err.stack });
    await disconnectDB().catch(() => {});
    process.exit(1);
  }
};

seed();
