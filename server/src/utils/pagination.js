// Lee page y limit de la query y calcula el skip de Mongo
export const getPagination = (query = {}) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(Math.max(1, Number(query.limit) || 20), 100);
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};

// Construye la respuesta paginada con la forma de la guía: meta + links + data
export const buildPagination = (req, total, page, limit) => {
  const totalPages = Math.ceil(total / limit) || 1;

  // Mantiene los filtros activos y cambia solo page/limit
  const url = (pagina) => {
    const params = new URLSearchParams(req.query);
    params.set('page', String(pagina));
    params.set('limit', String(limit));
    return `${req.baseUrl}${req.path}?${params.toString()}`;
  };

  return {
    meta: {
      total,
      page,
      limit,
      totalPages,
      hasPrev: page > 1,
      hasNext: page < totalPages,
    },
    links: {
      self: url(page),
      first: url(1),
      prev: page > 1 ? url(page - 1) : null,
      next: page < totalPages ? url(page + 1) : null,
      last: url(totalPages),
    },
  };
};
