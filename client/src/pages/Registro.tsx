import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Aviso } from '../components/Aviso'
import { AuthLayout } from '../components/AuthLayout'
import {
  AyudaAuth,
  FormularioAuth,
  PieAuth,
  SubtituloAuth,
  TituloAuth,
} from '../components/authStyles'
import { Boton } from '../components/Boton'
import { Campo } from '../components/Campo'
import { Icono } from '../components/Icono'
import { useAuth } from '../hooks/useAuth'
import { registrar } from '../services/auth'
import { esEmailValido, esPasswordValida, esUsernameValido } from '../utils/validaciones'

export function Registro() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [repetir, setRepetir] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!esUsernameValido(username)) {
      setError('El usuario debe tener entre 3 y 30 caracteres: minúsculas, números o guion bajo')
      return
    }

    if (!esEmailValido(email)) {
      setError('El correo no tiene un formato válido')
      return
    }

    if (!esPasswordValida(password)) {
      setError('La contraseña debe tener entre 8 y 100 caracteres, con mayúscula, minúscula y número')
      return
    }

    if (password !== repetir) {
      setError('Las contraseñas no coinciden')
      return
    }

    setEnviando(true)
    setError(null)
    let cuentaCreada = false

    try {
      await registrar({
        username: username.trim().toLowerCase(),
        email: email.trim().toLowerCase(),
        password,
      })
      cuentaCreada = true
      await login(email.trim(), password)
      navigate('/panel', { replace: true })
    } catch (err) {
      setError(
        cuentaCreada
          ? 'La cuenta se creó, pero no pudimos iniciar sesión. Prueba desde el login.'
          : err instanceof Error
            ? err.message
            : 'No se pudo crear la cuenta',
      )
    } finally {
      setEnviando(false)
    }
  }

  if (user) {
    return <Navigate to="/panel" replace />
  }

  return (
    <AuthLayout>
      <TituloAuth>Crear cuenta</TituloAuth>
      <SubtituloAuth>Regístrate para entrar a la biblioteca y guardar tu sesión.</SubtituloAuth>

      <FormularioAuth onSubmit={handleSubmit}>
        <Campo
          etiqueta="Usuario"
          valor={username}
          onChange={setUsername}
          autoComplete="username"
          placeholder="ana_perez"
          disabled={enviando}
          requerido
          icono="perfil"
        />
        <Campo
          etiqueta="Correo"
          valor={email}
          onChange={setEmail}
          type="email"
          autoComplete="email"
          placeholder="tu@correo.com"
          disabled={enviando}
          requerido
          icono="correo"
        />
        <Campo
          etiqueta="Contraseña"
          valor={password}
          onChange={setPassword}
          type="password"
          autoComplete="new-password"
          placeholder="Tu contraseña"
          disabled={enviando}
          requerido
          icono="candado"
        />
        <AyudaAuth>Mínimo 8 caracteres, con una mayúscula, una minúscula y un número.</AyudaAuth>
        <Campo
          etiqueta="Repetir contraseña"
          valor={repetir}
          onChange={setRepetir}
          type="password"
          autoComplete="new-password"
          placeholder="Repite la contraseña"
          disabled={enviando}
          requerido
          icono="candado"
        />
        {error && <Aviso role="alert">{error}</Aviso>}
        <Boton type="submit" disabled={enviando}>
          <Icono nombre="registro" tamano={18} />
          {enviando ? 'Creando cuenta…' : 'Crear cuenta'}
        </Boton>
      </FormularioAuth>

      <PieAuth>
        ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
      </PieAuth>
      <PieAuth>
        <Link to="/catalogo">Explorar el catálogo sin cuenta</Link>
      </PieAuth>
    </AuthLayout>
  )
}
