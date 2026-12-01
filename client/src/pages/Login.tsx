import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Aviso } from '../components/Aviso'
import { AuthLayout } from '../components/AuthLayout'
import {
  FormularioAuth,
  PieAuth,
  SubtituloAuth,
  TituloAuth,
} from '../components/authStyles'
import { Boton } from '../components/Boton'
import { Campo } from '../components/Campo'
import { useAuth } from '../hooks/useAuth'
import { esEmailValido } from '../utils/validaciones'

export function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)

  // Ruta que el usuario quiso abrir antes de que lo mandaran al login
  const destino = (location.state as { from?: string } | null)?.from ?? '/panel'

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!esEmailValido(email)) {
      setError('El correo no tiene un formato válido')
      return
    }

    if (!password) {
      setError('Ingresá tu contraseña')
      return
    }

    setEnviando(true)
    setError(null)

    try {
      await login(email.trim(), password)
      navigate(destino, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo iniciar sesión')
    } finally {
      setEnviando(false)
    }
  }

  // Si ya hay sesión, el formulario no tiene nada que hacer
  if (user) {
    return <Navigate to={destino} replace />
  }

  return (
    <AuthLayout>
      <TituloAuth>Iniciar sesión</TituloAuth>
      <SubtituloAuth>Entrá con el correo y la contraseña de tu cuenta.</SubtituloAuth>

      <FormularioAuth onSubmit={handleSubmit}>
        <Campo
          etiqueta="Correo"
          valor={email}
          onChange={setEmail}
          type="email"
          autoComplete="email"
          placeholder="tu@correo.com"
          disabled={enviando}
          requerido
        />
        <Campo
          etiqueta="Contraseña"
          valor={password}
          onChange={setPassword}
          type="password"
          autoComplete="current-password"
          placeholder="Tu contraseña"
          disabled={enviando}
          requerido
        />
        {error && <Aviso role="alert">{error}</Aviso>}
        <Boton type="submit" disabled={enviando}>
          {enviando ? 'Entrando…' : 'Entrar'}
        </Boton>
      </FormularioAuth>

      <PieAuth>
        ¿No tenés cuenta? <Link to="/registro">Creá una</Link>
      </PieAuth>
      <PieAuth>
        <Link to="/catalogo">Explorar el catálogo sin cuenta</Link>
      </PieAuth>
    </AuthLayout>
  )
}
