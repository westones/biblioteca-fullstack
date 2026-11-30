// Error con código HTTP para poder responder 404, 400, etc.
export class ApiError extends Error {
  constructor(status, message, errors) {
    super(message);
    this.status = status;
    if (errors) this.errors = errors;
  }
}
