import Home from '@/views/Home'
import { meta } from '@/i18n/site'

export const metadata = meta('en', 'home')

export default function Page() {
  return <Home lang="en" />
}
