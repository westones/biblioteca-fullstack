import slowDown from 'express-slow-down';

export const ventanaMs = 15 * 60 * 1000;

// A partir de 50 peticiones en 15 minutos, cada petición extra espera un segundo
// más que la anterior, hasta un máximo de 10 segundos. Frena el scraping sin
// bloquear al usuario normal.
export const apiSlowDown = slowDown({
  windowMs: ventanaMs,
  delayAfter: 50,
  delayMs: (usadas, req) => (usadas - req.slowDown.limit) * 1000,
  maxDelayMs: 10000,
});
