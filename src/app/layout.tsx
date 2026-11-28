import type { Metadata } from 'next'
// Montserrat is bundled with the site (no Google Fonts fetch at build time).
import '@fontsource/montserrat/400.css'
import '@fontsource/montserrat/400-italic.css'
import '@fontsource/montserrat/600.css'
import '@fontsource/montserrat/600-italic.css'
import '@fontsource/montserrat/700.css'
import '@fontsource/montserrat/700-italic.css'
import '@fontsource/montserrat/900.css'
import '@fontsource/montserrat/900-italic.css'
import './globals.css'
import LangRedirect from '@/components/LangRedirect'

export const metadata: Metadata = {
  title: 'The Hysterical Ladies',
  description: 'A Musical Cabaret exploring the sexual awakenings & escapades of Three "Hysterical" Ladies!',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" style={{ ['--font-montserrat' as string]: "'Montserrat'" }}>
      <head><LangRedirect /></head>
      <body>
        <a href="#main" className="skip-link">Aller au contenu</a>
        {children}
      </body>
    </html>
  )
}
