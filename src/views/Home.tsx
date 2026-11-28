/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import { ROUTES, type Lang } from '@/i18n/site'
import OriginalContactForm from '@/components/OriginalContactForm'


/*
 * Home rebuilt from measurements of hystericalladies.net (desktop, 1234px wide content).
 * Each section has the original's fixed desktop height and its illustration as a
 * full-bleed object-cover background; text sits on top at the measured offsets.
 * Below md, the original swaps in its mobile-only illustrations (mobile2, mobile, mobile-news).
 */

const IMG = '/images/'

function PillButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href}
      className="inline-flex items-center justify-center min-w-[130px] h-[50px] px-6 rounded-full
                 bg-accent text-white text-[16px] font-normal hover:brightness-110 transition">
      {children}
    </Link>
  )
}

function SectionTitle({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`text-[34px] md:text-[48px] leading-[1.3] font-semibold not-italic text-white
                    underline underline-offset-[6px] decoration-2 ${className}`}>
      {children}
    </h2>
  )
}

/* Copy of the original home page in its three languages (/, /en, /es). */
const T = {
  fr: {
    quotes: [
      'Si les Andrew Sisters chantaient sur les verrues génitales et la masturbation',
      'Un trio sexy dévoile les secrets cachés et inavoués de la féminité',
      'Un mélange de récits authentiques, de faits historiques, enveloppés dans des harmonies somptueuses',
      'Vous allez certainement apprendre une ou deux choses',
    ],
    quotesH: 1215, datesTop: 1056, dates: 'Dates',
    overview: 'Aperçu', more: 'Plus',
    support: 'Contribuer', donate: 'Faire un don.',
    contact: 'Contact', contactSub: 'Questions par rapport à nos tournées.', contactH: 741,
  },
  en: {
    quotes: [
      'If the Andrew Sisters sang about genital warts and masturbation',
      'A Strikingly sexy trio reveal the hidden, unspoken secrets of femininity',
      'Distilling true stories, historical facts, wrapped up in lush harmonies',
      "You're sure to learn a thing or two",
    ],
    quotesH: 1080, datesTop: 921, dates: 'Tour Dates',
    overview: 'A Sneak Peek', more: 'See more',
    support: 'Support', donate: '',
    contact: 'Contact Us', contactSub: 'For inquiries about booking or general information, please reach out.', contactH: 765,
  },
  es: {
    quotes: [
      'Si las Hermanas Andrews cantaran sobre las verrugas genitales y la masturbación',
      'Un trío sensual que desvela los secretos ocultos e inconfesables de la feminidad',
      'Una mezcla de relatos auténticos y hechos históricos, envueltos en armonías suntuosas',
      'Seguro que aprenderán un par de cosas',
    ],
    quotesH: 1215, datesTop: 1056, dates: 'Fechas',
    overview: 'Teaser', more: 'Plus',
    support: 'Colaborar', donate: '',
    contact: 'Contacto', contactSub: 'Coméntanos tus dudas.', contactH: 741,
  },
} satisfies Record<Lang, unknown>

export default function Home({ lang }: { lang: Lang }) {
  const t = T[lang]
  const R = ROUTES[lang]

  return (
    <>
      <NavBar lang={lang} page="home" />

      <main id="main">

        {/* 1 — Hero: poster illustration (title is part of the artwork) + 3 partner logos */}
        <section aria-label="The Catalogue of Sexual Anxieties by The Hysterical Ladies"
          className="relative overflow-hidden bg-[#1D1E20] mt-nav md:mt-0 h-[62vw] min-h-[240px] md:h-[901px] md:min-h-0">
          <img src={`${IMG}news-AE0464l8WPU6Oa0w.png`} alt="The Catalogue of Sexual Anxieties — by The Hysterical Ladies"
            className="absolute inset-0 w-full h-full object-cover object-center" fetchPriority="high" />
          {/* Original darkens the poster with a #1D1E20 layer at 53% opacity */}
          <div aria-hidden="true" className="absolute inset-0 bg-[#1D1E20] opacity-[0.53]" />
          <div className="relative mx-auto h-full max-w-[1224px]">
            <img src={`${IMG}aha-A0xwab5eN0T27gQv.png`} alt="Au Haz'Art"
              className="absolute left-[3%] top-[10px] w-[36px] h-[36px] md:left-0 md:top-[111px] md:w-[74px] md:h-[75px] object-contain" />
            <img src={`${IMG}logo-white-150x70-Ylev9BxNqXSVX2Ga.png`} alt="ADAMI"
              className="absolute left-[41.2%] top-[16px] w-[52px] h-[24px] md:top-[126px] md:w-[102px] md:h-[46px] object-contain" />
            <img src={`${IMG}logospedidam-mxBZaNRo2DC2oVKN.png`} alt="SPEDIDAM"
              className="absolute left-[84.1%] top-[20px] w-[44px] h-[16px] md:top-[137px] md:w-[85px] md:h-[31px] object-contain" />
          </div>
        </section>

        {/* 2 — Aperçu: title, YouTube "Sneaky Peak", Plus button */}
        <section aria-labelledby="apercu-title" className="bg-[#080808] md:h-[1087px]">
          <div className="mx-auto max-w-[1224px] px-4 md:px-0 pt-12 pb-14 md:pt-[72px] md:pb-0 flex flex-col items-center">
            <SectionTitle className="text-center"><span id="apercu-title">{t.overview}</span></SectionTitle>
            <div className="mt-8 md:mt-[82px] w-full max-w-[1208px] aspect-video md:aspect-auto md:h-[730px]">
              <iframe
                src="https://www.youtube.com/embed/olEmAx2ZdM8"
                title="Sneaky Peak : The Catalogue of Sexual Anxieties"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <div className="mt-10 md:mt-[50px]">
              <PillButton href={R.gallery}>{t.more}</PillButton>
            </div>
          </div>
        </section>

        {/* 3 — Quotes: pin-up with mirror on the left, reviews column on the right */}
        <section aria-label="★★★★★" className="relative overflow-hidden bg-black md:h-[var(--qh)]" style={{ ['--qh' as string]: `${t.quotesH}px` }}>
          <picture>
            <source media="(max-width: 767px)" srcSet={`${IMG}mobile2-A1aJ8kQjE9tV35yD.png`} />
            <img src={`${IMG}vintage1-YX4bo89J9RcnnKDK.png`} alt=""
              className="block w-full h-auto md:absolute md:inset-0 md:h-full md:object-cover md:object-center" loading="lazy" />
          </picture>
          <div className="relative mx-auto h-full max-w-[1224px]">
            <div className="px-5 py-12 md:p-0 md:absolute md:left-[44.8%] md:right-0 md:top-[80px] text-center">
              <p className="text-[36px] md:text-[64px] leading-[1.3] font-semibold text-white">&quot;It&apos;s a bold original&quot;</p>
              <p className="mt-5 md:mt-[39px] text-[34px] md:text-[48px] leading-[1.3] text-accent tracking-[0.05em]" aria-label="5 stars">★★★★★</p>
              <ul className="mt-8 md:mt-[63px] flex flex-col gap-8 md:gap-[60px] md:px-[35px]">
                {t.quotes.map((q, i) => (
                  <li key={q}
                    className={`text-[22px] md:text-[32px] leading-[1.3] font-bold ${i % 2 === 0 ? 'text-accent' : 'text-white'}`}>
                    &quot;{q}&quot;
                  </li>
                ))}
              </ul>
              <div className="mt-10 md:hidden"><PillButton href={R.upcoming}>{t.dates}</PillButton></div>
            </div>
            <div className="hidden md:block absolute top-[var(--dt)] left-[44.8%] right-0 text-center" style={{ ['--dt' as string]: `${t.datesTop}px` }}>
              <PillButton href={R.upcoming}>{t.dates}</PillButton>
            </div>
          </div>
        </section>

        {/* 4 — Upcoming: marquee + pin-up artwork; English copy as on the original */}
        <section aria-labelledby="upcoming-title" className="relative overflow-hidden bg-black md:h-[1178px]">
          <div className="relative z-10 mx-auto h-full max-w-[1224px] px-4 xl:px-0 pt-12 pb-8 md:p-0 text-center">
            <SectionTitle className="md:absolute md:left-1/2 md:-translate-x-1/2 md:top-[97px] whitespace-nowrap">
              <span id="upcoming-title">Upcoming</span>
            </SectionTitle>
            <div className="mt-6 md:mt-0 md:absolute md:left-[32.9%] md:w-[37.7%] md:top-[209px]">
              <p className="text-[20px] md:text-[24px] leading-[1.3] font-semibold text-white">Know more about our tour dates!</p>
              <div className="mt-6 md:mt-[40px]"><PillButton href={R.upcoming}>Tour Dates</PillButton></div>
            </div>
          </div>
          <picture>
            <source media="(max-width: 767px)" srcSet={`${IMG}mobile-A85MwzraQNsLXyOj.png`} />
            <img src={`${IMG}web-site-the-hysterical-ladies-YZ9EVZWqD1CzJRp6.png`} alt="Paris — January 2026 — 7, 8, 9, 10, 11 · 14, 15, 16, 17, 18 · 21, 22, 23, 24 & 25"
              className="block w-full h-auto md:absolute md:inset-0 md:h-full md:object-cover md:object-center" loading="lazy" />
          </picture>
        </section>

        {/* 5 — Contribuer: red pin-up artwork + HelloAsso widget */}
        <section aria-labelledby="contribuer-title" className="relative overflow-hidden bg-accent md:h-[1171px]">
          <picture>
            <source media="(max-width: 767px)" srcSet={`${IMG}mobile-news-YNqr14N1R6FMDeez.png`} />
            <img src={`${IMG}about-m5Kb3lQV8lFVQXQ5.png`} alt=""
              className="block w-full h-auto md:absolute md:inset-0 md:h-full md:object-cover md:object-center" loading="lazy" />
          </picture>
          <div className="relative mx-auto h-full max-w-[1224px] px-4 xl:px-0 py-10 md:p-0 flex flex-col items-center">
            <SectionTitle className="md:absolute md:left-1/2 md:-translate-x-1/2 md:top-[97px]">
              <span id="contribuer-title">{t.support}</span>
            </SectionTitle>
            {t.donate && (
              <p className="mt-6 md:mt-0 md:absolute md:left-1/2 md:-translate-x-1/2 md:top-[209px] text-[16px] text-white">{t.donate}</p>
            )}
            <iframe
              id="haWidget"
              src="https://www.helloasso.com/associations/au-haz-art/formulaires/3/widget"
              title="HelloAsso — Au Haz'Art"
              className="mt-4 md:mt-0 md:absolute md:left-1/2 md:-translate-x-1/2 md:top-[233px] w-full max-w-[400px] h-[774px] border-0 bg-white"
              loading="lazy"
            />
          </div>
        </section>

        {/* 6 — Contact: stage photo background + dark form card */}
        <section aria-labelledby="contact-title"
          className="relative overflow-hidden bg-[#1D1E20] bg-cover bg-center md:bg-fixed md:h-[var(--ch)]"
          style={{ backgroundImage: `url(${IMG}contact-Yyv76eGb06SwQ1PL.png)`, ['--ch' as string]: `${t.contactH}px` }}>
          {/* Original: fixed background with a #1D1E20 layer at 45% */}
          <div aria-hidden="true" className="absolute inset-0 bg-[#1D1E20] opacity-[0.45]" />
          <div className="relative mx-auto max-w-[1224px] px-4 xl:px-0 pt-12 pb-12 md:pt-[80px] md:pb-0 flex flex-col items-center text-center">
            <SectionTitle><span id="contact-title">{t.contact}</span></SectionTitle>
            <p className="mt-3 md:mt-[18px] max-w-[400px] text-[16px] leading-[24px] text-white">{t.contactSub}</p>
            <div className="mt-6 md:mt-[33px] w-full flex justify-center"><OriginalContactForm lang={lang} idPrefix="home" /></div>
          </div>
        </section>

      </main>

      <Footer lang={lang} />
    </>
  )
}
