import Home from '@/views/Home'
import { meta } from '@/i18n/site'

export const metadata = meta('es', 'home')

export default function Page() {
  return <Home lang="es" />
}
