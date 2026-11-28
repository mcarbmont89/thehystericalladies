/* eslint-disable @next/next/no-img-element */
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import { Section, Pos, Center, PageTitle } from '@/components/Measured'
import type { Lang } from '@/i18n/site'


// Measured on hystericalladies.net/a-venir (1234px layout).
const T: Record<Lang, { title: string; stay: string; book: string }> = {
  fr: { title: 'Upcoming Projects', stay: 'STAY TUNED FOR UPDATES!', book: 'Réserver' },
  en: { title: 'Upcoming Projects', stay: 'STAY TUNED FOR UPDATES!', book: 'Buy Tickets' },
  es: { title: 'Próximos Proyectos', stay: 'ESTATE ATENTO!', book: 'Comprar boletos' },
}

export default function Upcoming({ lang }: { lang: Lang }) {
  const t = T[lang]
  return (
    <>
      <NavBar lang={lang} page="upcoming" />
      <main id="main">
        <Section h={2191} first className="bg-[#080808]" label={t.title}>
          <Center y={151}><PageTitle>{t.title}</PageTitle></Center>
          <Center y={247}>
            <a href="https://www.instagram.com/thecatalogueofsexualanxieties/" target="_blank" rel="noopener noreferrer"
              className="text-[18px] font-semibold text-white underline underline-offset-4">
              {t.stay}
            </a>
          </Center>
          <Pos x={242} y={312} w={740}>
            <img src="/images/affiche-a3-avec-bandeau-Bae2mZBsZHvou3Oy.jpg"
              alt="The Catalogue of Sexual Anxieties — Théâtre Essaïon, Paris, 7–25 January 2026"
              className="block w-full h-auto object-cover" style={{ aspectRatio: '740 / 1057' }} />
          </Pos>
          <Center y={1448}>
            <a href="https://essaion-theatre.com/spectacle/the-catalogue-of-sexual-anxieties/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-[130px] h-[50px] rounded-full bg-[#E21C21] text-[16px] text-white hover:brightness-110">
              {t.book}
            </a>
          </Center>
        </Section>
      </main>
      <Footer lang={lang} />
    </>
  )
}
