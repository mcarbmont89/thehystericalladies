import Home from '@/views/Home'
import { meta } from '@/i18n/site'

export const metadata = meta('fr', 'home')

export default function Page() {
  return <Home lang="fr" />
}
