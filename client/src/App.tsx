import { Route, Routes } from 'react-router-dom'
import { LayoutPrivado } from './components/LayoutPrivado'
import { LayoutPublico } from './components/LayoutPublico'
import { RutaAdmin } from './components/RutaAdmin'
import { RutaPrivada } from './components/RutaPrivada'
import { Catalogo } from './pages/Catalogo'
import { InicioPublico } from './pages/InicioPublico'
import { LibroEditar } from './pages/LibroEditar'
import { LibroNuevo } from './pages/LibroNuevo'
import { Libros } from './pages/Libros'
import { Login } from './pages/Login'
import { NotFound } from './pages/NotFound'
import { Panel } from './pages/Panel'
import { Perfil } from './pages/Perfil'
import { Registro } from './pages/Registro'
import { SocioEditar } from './pages/SocioEditar'
import { SocioNuevo } from './pages/SocioNuevo'
import { Socios } from './pages/Socios'

function App() {
  return (
    <Routes>
      <Route element={<LayoutPublico />}>
        <Route index element={<InicioPublico />} />
        <Route path="catalogo" element={<Catalogo />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Registro />} />

      <Route element={<RutaPrivada />}>
        <Route element={<LayoutPrivado />}>
          <Route path="panel" element={<Panel />} />
          <Route path="libros" element={<Libros />} />
          <Route path="libros/nuevo" element={<LibroNuevo />} />
          <Route path="libros/:id/editar" element={<LibroEditar />} />
          <Route element={<RutaAdmin />}>
            <Route path="socios" element={<Socios />} />
            <Route path="socios/nuevo" element={<SocioNuevo />} />
            <Route path="socios/:id/editar" element={<SocioEditar />} />
          </Route>
          <Route path="perfil" element={<Perfil />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default App
