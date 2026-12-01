import styled from '@emotion/styled'
import { AccesoRapido } from './AccesoRapido'

const Titulo = styled.h2`
  margin: 0 0 ${({ theme }) => theme.space.md};
  font-family: ${({ theme }) => theme.font.heading};
  font-size: ${({ theme }) => theme.font.sizes.xl};
  font-weight: 600;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: ${({ theme }) => theme.space.md};
`

export function AccesosPanel({ esAdmin }: { esAdmin: boolean }) {
  return (
    <section>
      <Titulo>Accesos rápidos</Titulo>
      <Grid>
        <AccesoRapido
          to="/catalogo"
          icono="libro"
          titulo="Explorar catálogo"
          detalle="Buscá por título y mirá las portadas."
        />
        <AccesoRapido
          to="/libros/nuevo"
          icono="libro"
          titulo="Cargar un libro"
          detalle="Sumá un título nuevo al catálogo."
        />
        {esAdmin && (
          <AccesoRapido
            to="/socios"
            icono="socios"
            titulo="Gestionar socios"
            detalle="Altas, ediciones y bajas de socios."
          />
        )}
        <AccesoRapido
          to="/perfil"
          icono="perfil"
          titulo="Mi perfil"
          detalle="Revisá los datos de tu cuenta."
        />
      </Grid>
    </section>
  )
}
