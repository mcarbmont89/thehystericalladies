import News from '@/views/News'
import { meta } from '@/i18n/site'

export const metadata = meta('en', 'news')

export default function Page() {
  return <News lang="en" />
}
