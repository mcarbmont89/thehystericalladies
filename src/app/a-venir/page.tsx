/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import { Section, Pos, Center, PageTitle } from '@/components/Measured'
import fr from '@/data/fr'

export const metadata: Metadata = {
  title: 'Exciting Upcoming Shows Featuring Musical Cabaret and Comedy Acts | The Hysterical Ladies',
  description: fr.meta.description,
}

// Measured on hystericalladies.net/a-venir (1234px layout).
export default function UpcomingPage() {
  return (
    <>
      <NavBar links={fr.nav} currentLang="fr" currentPath="/a-venir" />
      <main id="main">
        <Section h={2191} first className="bg-[#080808]" label="Upcoming Projects">
          <Center y={151}><PageTitle>Upcoming Projects</PageTitle></Center>
          <Center y={247}>
            <a href="https://www.instagram.com/thecatalogueofsexualanxieties/" target="_blank" rel="noopener noreferrer"
              className="text-[18px] font-semibold text-white underline underline-offset-4">
              STAY TUNED FOR UPDATES!
            </a>
          </Center>
          <Pos x={242} y={312} w={740}>
            <img src="/images/affiche-a3-avec-bandeau-Bae2mZBsZHvou3Oy.jpg"
              alt="The Catalogue of Sexual Anxieties — Théâtre Essaïon, Paris, du 7 au 25 janvier 2026"
              className="block w-full h-auto object-cover" style={{ aspectRatio: '740 / 1057' }} />
          </Pos>
          <Center y={1448}>
            <a href="https://essaion-theatre.com/spectacle/the-catalogue-of-sexual-anxieties/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-[130px] h-[50px] rounded-full bg-[#E21C21] text-[16px] text-white hover:brightness-110">
              Réserver
            </a>
          </Center>
        </Section>
      </main>
      <Footer content={fr} />
    </>
  )
}
