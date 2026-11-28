import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import { Section, Pos, Center, PageTitle, Photo, Embed } from '@/components/Measured'
import type { Lang } from '@/i18n/site'


const IMG = '/images/'
// Not in the repo yet: served from the original's CDN until the file is added to public/images.
const P1114710 = 'https://assets.zyrosite.com/Yyv7920xNLHEPBb6/p1114710-e0CFOfqZZZQyRZUO.JPG'

function GalleryTitle({ x, y, w, children }: { x: number; y: number; w: number; children: React.ReactNode }) {
  return (
    <Pos x={x} y={y} w={w}>
      <h2 className="text-[24px] md:text-[32px] leading-[1.3] font-bold text-white">{children}</h2>
    </Pos>
  )
}

const square = (files: string[], y1: number, y2: number) =>
  files.map((f, i) => ({ src: f.startsWith('http') ? f : IMG + f, x: [5, 413, 821][i % 3], y: i < 3 ? y1 : y2 }))

// Measured on hystericalladies.net/apercu (1234px layout).
const T: Record<Lang, { title: string; sub: string; essaion: [string, string]; whiteBear: string; skirts: string }> = {
  fr: { title: 'Gallerie', sub: "Jetez un coup d'œil à la galerie pour suivre nos escapades actuelles.", essaion: ['Théâtre Essaïon', ', Paris- Octobre 2024'], whiteBear: 'Théâtre White Bear Londres - Septembre 2024', skirts: 'Skirts of Fire Festival - March 2024' },
  en: { title: 'The Gallery', sub: 'Peek into the Gallery to follow our current escapades.', essaion: ['Théâtre Essaïon', ', Paris- Octobre 2024'], whiteBear: 'Théâtre White Bear Londres - Septembre 2024', skirts: 'Skirts of Fire Festival - March 2024' },
  es: { title: 'Galería', sub: 'Échale un vistazo a la galería para conocer nuestras aventuras.', essaion: ['Teatro Essaïon', ', Paris- Octubre 2024'], whiteBear: 'Teatro White Bear, Londres - Septiembre 2024', skirts: 'Skirts of Fire Festival - Marzo 2024' },
}

export default function Gallery({ lang }: { lang: Lang }) {
  const t = T[lang]
  return (
    <>
      <NavBar lang={lang} page="gallery" />
      <main id="main">

        <Section h={1825} first className="bg-accent" label={t.title}>
          <Center y={129}><PageTitle>{t.title}</PageTitle></Center>
          <Center y={207}>
            <p className="mx-auto max-w-[400px] text-[16px] leading-[1.5] text-white">
              {t.sub}
            </p>
          </Center>
          <Embed x={211} y={287} w={822} h={490} src="https://www.youtube.com/embed/cOFvMe6AwqA" title="The Catalogue Of Sexual Anxieties - Preparation For Sex" />
          <Embed x={211} y={793} w={822} h={490} src="https://www.youtube.com/embed/TPJbJD22Rl4" title="Teaser Paris - The catalogue of sexual anxieties" />
          <Embed x={211} y={1315} w={822} h={488} src="https://www.youtube.com/embed/GJFuTStdB4s" title="Catalogue short teaser" />
        </Section>

        <Section h={2187} className="bg-[#080808]" label="Théâtre Essaïon et White Bear">
          <GalleryTitle x={5} y={80} w={700}><span className="font-black">{t.essaion[0]}</span>{t.essaion[1]}</GalleryTitle>
          <div className="grid grid-cols-2 gap-0 md:contents">
            <Photo x={5} y={200} w={612} h={459} src={`${IMG}p1114731-Su141C5LRfqwPygq.JPG`} alt="Théâtre Essaïon, Paris — October 2024" />
            <Photo x={617} y={200} w={612} h={459} src={`${IMG}p1114743-zMuvnE4KJZZVtQ0r.JPG`} alt="Théâtre Essaïon, Paris — October 2024" />
            <Photo x={5} y={659} w={612} h={459} src={P1114710} alt="Théâtre Essaïon, Paris — October 2024" />
            <Photo x={617} y={659} w={612} h={459} src={`${IMG}p1114776-p5dj6lKobz7lzWrj.JPG`} alt="Théâtre Essaïon, Paris — October 2024" />
          </div>

          <GalleryTitle x={5} y={1200} w={800}><span className="font-black">{t.whiteBear}</span></GalleryTitle>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-0 md:contents">
            {square(['img_9775-XfgbZaWru1Ay6fFF.jpg', 'img_9832-a8SDvA6ZTRm9zemN.jpg', 'img_9679-0ACv45cCj8iBF9RV.jpg',
                     'img_9692-GMiln8D0yexG5Ajy.jpg', 'img_9791-ASCX4zhnm8DIpCQJ.jpg', 'img_9786-wONr2QGzHYC3m7ke.jpg'], 1304, 1794)
              .map(p => <Photo key={p.src} x={p.x} y={p.y} w={408} h={408} src={p.src} alt="White Bear Theatre, London — September 2024" />)}
          </div>
        </Section>

        <Section h={2037} className="bg-[#080808]" label="Skirts of Fire, Edmonton, Paris">
          <GalleryTitle x={11} y={62} w={700}>{t.skirts}</GalleryTitle>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-0 md:contents">
            {square(['img_1554-mk39oOJQvkcp13bW.JPG', 'img_1560-Yg29oeyJjRT5PN6L.JPG', 'img_1540-YX4bokxqBxTZr3Wz.JPG',
                     'img_1568-dWxbokOrPPh9b1gK.JPG', 'img_1557-d95g204bVoCENzwG.JPG', 'img_1550-ALpoNkPrw2syOlx4.JPG'], 266, 674)
              .map(p => <Photo key={p.src} x={p.x} y={p.y} w={408} h={408} src={p.src} alt="Skirts of Fire Festival — March 2024" />)}
          </div>

          <GalleryTitle x={5} y={1080} w={600}>Edmonton - 2023</GalleryTitle>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 md:contents">
            <Photo x={5} y={1172} w={402} h={237} src={`${IMG}august-9-2023-photo-3-YBg4OkpBxzI0Jokl.jpg`} alt="Edmonton Fringe 2023" />
            <Photo x={407} y={1168} w={402} h={214} src={`${IMG}august-9-2023-photo-1-YbN9k2axXXcq0qrB.jpg`} alt="Edmonton Fringe 2023" />
            <Photo x={809} y={1172} w={402} h={235} src={`${IMG}august-9-2023-photo-2-m2WQJw4gZ2Tb6nGq.jpg`} alt="Edmonton Fringe 2023" />
          </div>

          <GalleryTitle x={5} y={1518} w={600}>Paris - 2022</GalleryTitle>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 md:contents">
            <Photo x={5} y={1624} w={408} h={272} src={`${IMG}photo-2022-09-11-22-30-03-AE04w9o53JhVbObw.jpg`} alt="Paris 2022" />
            <Photo x={413} y={1624} w={408} h={272} src={`${IMG}photo-2022-09-11-22-30-03-no-AQEpazyQ3wipz24Z.jpg`} alt="Paris 2022" />
            <Photo x={821} y={1624} w={408} h={272} src={`${IMG}photo-2022-09-11-22-30-03-t-Yan9wGyO9LIQ95zv.jpg`} alt="Paris 2022" />
          </div>
        </Section>

      </main>
      <Footer lang={lang} />
    </>
  )
}
