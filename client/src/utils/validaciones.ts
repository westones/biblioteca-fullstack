// Las mismas comprobaciones simples que hace el backend.
export const esEmailValido = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())

export const esUsernameValido = (username: string) =>
  /^[a-z0-9_]{3,30}$/.test(username.trim())

export const esPasswordValida = (password: string) =>
  password.length >= 8 &&
  password.length <= 100 &&
  /[A-Z]/.test(password) &&
  /[a-z]/.test(password) &&
  /\d/.test(password)
