import {
  AlertCircle,
  ArrowRight,
  BookMarked,
  BookOpen,
  BookPlus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Home,
  LayoutDashboard,
  Library,
  Lock,
  LogIn,
  LogOut,
  Mail,
  Pencil,
  Search,
  Tags,
  Trash2,
  UserPlus,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react'

export type NombreIcono =
  | 'inicio'
  | 'panel'
  | 'libro'
  | 'libro-mas'
  | 'libros'
  | 'biblioteca'
  | 'socios'
  | 'perfil'
  | 'salir'
  | 'entrar'
  | 'registro'
  | 'flecha'
  | 'buscar'
  | 'correo'
  | 'candado'
  | 'disponible'
  | 'genero'
  | 'aviso'
  | 'borrar'
  | 'lapiz'
  | 'atras'
  | 'siguiente'

const iconos: Record<NombreIcono, LucideIcon> = {
  inicio: Home,
  panel: LayoutDashboard,
  libro: BookOpen,
  'libro-mas': BookPlus,
  libros: BookMarked,
  biblioteca: Library,
  socios: Users,
  perfil: UserRound,
  salir: LogOut,
  entrar: LogIn,
  registro: UserPlus,
  flecha: ArrowRight,
  buscar: Search,
  correo: Mail,
  candado: Lock,
  disponible: CheckCircle2,
  genero: Tags,
  aviso: AlertCircle,
  borrar: Trash2,
  lapiz: Pencil,
  atras: ChevronLeft,
  siguiente: ChevronRight,
}

type Props = {
  nombre: NombreIcono
  tamano?: number
  className?: string
}

// Un solo punto de entrada para los iconos, sin atar los componentes a Lucide.
export function Icono({ nombre, tamano = 18, className }: Props) {
  const Componente = iconos[nombre]
  return (
    <Componente
      size={tamano}
      strokeWidth={1.8}
      className={className}
      aria-hidden="true"
      focusable="false"
    />
  )
}
