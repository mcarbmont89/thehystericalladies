import About from '@/views/About'
import { meta } from '@/i18n/site'

export const metadata = meta('fr', 'about')

export default function Page() {
  return <About lang="fr" />
}
