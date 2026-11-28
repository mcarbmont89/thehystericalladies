import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import OriginalContactForm from '@/components/OriginalContactForm'
import { Section, Pos, Center, PageTitle } from '@/components/Measured'
import type { Lang } from '@/i18n/site'


// Measured on hystericalladies.net/contact (1234px layout).
// The English subtitle wraps to two lines, so the form sits 24px lower there.
const T: Record<Lang, { title: string; sub: string; h: number; formY: number }> = {
  fr: { title: 'Contact', sub: 'Questions par rapport à nos tournées.', h: 828, formY: 311 },
  en: { title: 'Contact Us', sub: 'For inquiries about booking or general information, please reach out.', h: 852, formY: 335 },
  es: { title: 'Contacto', sub: 'Coméntanos tus dudas.', h: 828, formY: 311 },
}

export default function Contact({ lang }: { lang: Lang }) {
  const t = T[lang]
  return (
    <>
      <NavBar lang={lang} page="contact" />
      <main id="main">
        <Section h={t.h} first fixedBg bg="/images/contact-Yyv76eGb06SwQ1PL.png" overlay={['#1D1E20', 0.45]} className="bg-[#1D1E20]" label={t.title}>
          <Center y={167}><PageTitle underline>{t.title}</PageTitle></Center>
          <Center y={247}><p className="mx-auto max-w-[400px] text-[16px] leading-[24px] text-white">{t.sub}</p></Center>
          <Pos x={314} y={t.formY} w={606}>
            <OriginalContactForm lang={lang} />
          </Pos>
        </Section>
      </main>
      <Footer lang={lang} />
    </>
  )
}
