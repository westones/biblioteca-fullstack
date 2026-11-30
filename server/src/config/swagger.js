import swaggerJsdoc from 'swagger-jsdoc';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));

// swagger-jsdoc lee los @swagger de las rutas y los esquemas de src/docs
const options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'API Biblioteca - Libros, socios y préstamos',
      version: '1.0.0',
      description: [
        'API REST del proyecto de biblioteca (Express, Mongoose y MVC).',
        '',
        'Los GET son públicos. El resto necesita el token que devuelve el login:',
        'pulsa **Authorize** y pega el token (sin la palabra Bearer).',
      ].join('\n'),
    },
    servers: [
      { url: 'http://localhost:3000', description: 'Servidor de desarrollo' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Token devuelto por POST /api/auth/login',
        },
      },
    },
  },
  apis: [join(__dirname, '../routes/*.js'), join(__dirname, '../docs/*.yaml')],
};

export const swaggerDocument = swaggerJsdoc(options);
