import { accessLogger } from '../config/logger.js';

// Registra cada petición en access-<fecha>.log con información estructurada
export const requestLogger = (req, res, next) => {
  const inicio = process.hrtime.bigint();

  res.on('finish', () => {
    const duracionMs = Number(process.hrtime.bigint() - inicio) / 1e6;

    accessLogger.http('HTTP', {
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      duracionMs: Number(duracionMs.toFixed(2)),
      ip: req.ip,
      userAgent: req.get('user-agent') ?? null,
      contentLength: Number(res.get('content-length') ?? 0),
    });
  });

  next();
};
