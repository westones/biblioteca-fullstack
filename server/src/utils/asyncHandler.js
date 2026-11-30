// Envuelve controladores async para que cualquier rechazo llegue a next(err)
// y lo capture el middleware de errores centralizado.
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
