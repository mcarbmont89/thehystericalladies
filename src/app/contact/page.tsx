import type { Metadata } from 'next'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import OriginalContactForm from '@/components/OriginalContactForm'
import { Section, Pos, Center, PageTitle } from '@/components/Measured'
import en from '@/data/en'

export const metadata: Metadata = {
  title: 'Contact The Hysterical Ladies Musical Cabaret for booking inquiries. | The Hysterical Ladies',
  description: en.meta.description,
}

// Measured on hystericalladies.net/contact (1234px layout).
export default function ContactPage() {
  return (
    <>
      <NavBar links={en.nav} currentLang="en" currentPath="/contact" />
      <main id="main">
        <Section h={852} first fixedBg bg="/images/contact-Yyv76eGb06SwQ1PL.png" overlay={['#1D1E20', 0.45]} className="bg-[#1D1E20]" label="Contact">
          <Center y={167}><PageTitle underline>Contact Us</PageTitle></Center>
          <Center y={247}><p className="mx-auto max-w-[400px] text-[16px] leading-[24px] text-white">For inquiries about booking or general information, please reach out.</p></Center>
          <Pos x={314} y={335} w={606}>
            <OriginalContactForm />
          </Pos>
        </Section>
      </main>
      <Footer content={en} />
    </>
  )
}
