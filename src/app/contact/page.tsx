import Contact from '@/views/Contact'
import { meta } from '@/i18n/site'

export const metadata = meta('fr', 'contact')

export default function Page() {
  return <Contact lang="fr" />
}
