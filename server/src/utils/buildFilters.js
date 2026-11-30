// Escapa caracteres especiales de regex para que ?q= no rompa la búsqueda
export const escapeRegex = (texto) => String(texto).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// ?q= busca en un campo de texto; el resto de campos se comparan por valor exacto
export const buildFilters = (query = {}, { textField, fields = [] } = {}) => {
  const filtro = {};

  const texto = String(query.q ?? '').trim();
  if (textField && texto) {
    filtro[textField] = new RegExp(escapeRegex(texto), 'i');
  }

  for (const campo of fields) {
    if (query[campo] !== undefined && query[campo] !== '') {
      filtro[campo] = query[campo];
    }
  }

  return filtro;
};
