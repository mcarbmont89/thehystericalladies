import Gallery from '@/views/Gallery'
import { meta } from '@/i18n/site'

export const metadata = meta('en', 'gallery')

export default function Page() {
  return <Gallery lang="en" />
}
