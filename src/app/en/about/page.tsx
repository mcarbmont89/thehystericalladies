import About from '@/views/About'
import { meta } from '@/i18n/site'

export const metadata = meta('en', 'about')

export default function Page() {
  return <About lang="en" />
}
