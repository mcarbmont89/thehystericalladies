import type { Metadata } from 'next'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import OriginalContactForm from '@/components/OriginalContactForm'
import { Section, Pos, Center, PageTitle } from '@/components/Measured'
import fr from '@/data/fr'

export const metadata: Metadata = {
  title: 'Contact The Hysterical Ladies Musical Cabaret for booking inquiries. | The Hysterical Ladies',
  description: fr.meta.description,
}

// Measured on hystericalladies.net/contact (1234px layout).
export default function ContactPage() {
  return (
    <>
      <NavBar links={fr.nav} currentLang="fr" currentPath="/contact" />
      <main id="main">
        <Section h={828} first fixedBg bg="/images/contact-Yyv76eGb06SwQ1PL.png" overlay={['#1D1E20', 0.45]} className="bg-[#1D1E20]" label="Contact">
          <Center y={167}><PageTitle underline>Contact</PageTitle></Center>
          <Center y={247}><p className="text-[16px] text-white">Questions par rapport à nos tournées.</p></Center>
          <Pos x={314} y={311} w={606}>
            <OriginalContactForm />
          </Pos>
        </Section>
      </main>
      <Footer content={fr} />
    </>
  )
}
