import Upcoming from '@/views/Upcoming'
import { meta } from '@/i18n/site'

export const metadata = meta('en', 'upcoming')

export default function Page() {
  return <Upcoming lang="en" />
}
