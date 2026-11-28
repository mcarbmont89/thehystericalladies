import Upcoming from '@/views/Upcoming'
import { meta } from '@/i18n/site'

export const metadata = meta('fr', 'upcoming')

export default function Page() {
  return <Upcoming lang="fr" />
}
