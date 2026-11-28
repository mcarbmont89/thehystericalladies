/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import { Section, Pos, Center, PageTitle, Stack } from '@/components/Measured'
import en from '@/data/en'

export const metadata: Metadata = {
  title: 'The Hysterical Ladies Musical Cabaret About Page | The Hysterical Ladies',
  description: en.meta.description,
}

const IMG = '/images/'

// Measured on hystericalladies.net/a-propos (1234px layout). y is relative to the "Notre Équipe" section.
const TEAM: {
  name: string; role: string; src: string
  img: [x: number, y: number, w: number, h: number]
  cap: [x: number, y: number, w: number]
}[] = [
  { name: 'Charlotte Szabo',   role: 'Writer', src: 'image-3-dWxb7wr4eJH7PWBb.png',                         img: [108, 224, 200, 280], cap: [149, 457, 156] },
  { name: 'Marion Poli',       role: 'Writer', src: 'image-2-YX4bvzNgalSO6NpX.png',                         img: [474, 224, 200, 280], cap: [498, 457, 178] },
  { name: 'Aniqa Charania',    role: 'Writer', src: 'image-1-m6LJnr5R48uVNM1d.png',                         img: [823, 224, 200, 280], cap: [870, 457, 153] },
  { name: 'Patrice Peyrieras', role: 'Musical Director', src: 'patrice-concert-venise_edited-AzG75DjyDXu7q4Xj.jpg',   img: [108, 716, 246, 343], cap: [161, 1001, 194] },
  { name: 'Inès Amoura',       role: 'Director', src: 'ina-s-amoura-director-mp89Z6VxvwcRak68.JPG',          img: [464, 716, 221, 348], cap: [491, 1001, 194] },
  { name: 'YeoHyeon Jung',     role: 'Stage Manager',         src: 'yeohyeon-jung---stage-manager-A1aJEQ7jR3H1OvO6.JPG',  img: [810, 717, 249, 347], cap: [865, 1001, 194] },
  { name: 'Mallory Cheminet',  role: 'Choregrapher', src: 'mallory-cheminet---choregrapher-Yley86pyJ4CQrP4p.JPG', img: [108, 1198, 246, 453], cap: [161, 1584, 194] },
  { name: 'Jessica Rock',      role: 'Pianist', src: 'jessica-rock---pianist-Yley869167cbRRrG.JPG',          img: [454, 1198, 213, 457], cap: [473, 1584, 194] },
  { name: 'Anthony Nyro',      role: 'Assistant Producer', src: 'anthony-m5KbzJjZneIP5aX6.jpeg',                     img: [814, 1198, 243, 457], cap: [865, 1584, 194] },
  { name: 'Clémentine Marcès', role: 'President Au Haz Art', src: 'captura-desde-2024-11-19-01-34-05-m6LwEMVgWKhrQppn.png', img: [108, 1704, 246, 452], cap: [161, 2097, 194] },
]

export default function AboutPage() {
  return (
    <>
      <NavBar links={en.nav} currentLang="en" currentPath="/a-propos" />
      <main id="main">

        {/* Our Story — fixed red illustration background */}
        <Section h={1537} first fixedBg bg={`${IMG}imagen-de-whatsapp-2024-09-09-a-las-20.21.59_4749e7b8-AQEpOVDo1NUBxpZy.jpg`}
          overlay={['#1D1E20', 0.42]} className="bg-[#5b0a12]" label="Our Story">
          <Center y={167}><PageTitle>Our Story</PageTitle></Center>
          <Pos x={281} y={311} w={699}>
            <Stack gap={32} className="text-center text-[16px] leading-[24px] text-white" items={[
              <p>One rainy afternoon, three friends took refuge in a coffee shop, and settled in to discuss, debate and berate our love lives (or lack thereof). After many rounds of &quot;Was it me?,&quot;Oh you get that one straggly hair there too? &quot;Does your orgasm face look as weird as mine?&quot; It soon became apparent just how many overlaps in sexual anxieties there were, despite our ethnic, sexual, cultural, and religious differences. We also pondered how women dealt with the same issues throughout history, especially given any outspoken thought could deem a woman &quot;hysterical&quot;</p>,
              <p>It was here an idea for a show began to form. Our ambition was to <strong className="font-bold">normalise the abnormal!</strong> By airing out our own sexual anxieties, we hoped to bring light to issues that all women face. lifes too bloody short to worry about vagina size alone!</p>,
              <p>The three of us have had the honour to collaborate with established composer Patrice Peyrieras, who elevated our lyrics with his genius</p>,
              <p><em>The Catalogue of Sexual Anxieties</em> is a unique piece of theatre with an original score inspired by The Andrews Sisters. Our use of traditional swing era music makes a commentary on hegemonic femininity, as we lean into the contrast between tight harmonies and loose jokes.</p>,
              <p>We&apos;ve delved into the past present and future to conquer our sexual fears,all for your comedic pleasure!</p>,
              <p>So strap in, and strap-on…for a humpy ride!</p>,
            ]} />
          </Pos>
        </Section>

        {/* The Team — dark doodle background with #1D1E20 layer at 54% */}
        <Section h={2281} bg={`${IMG}imagen-de-whatsapp-2024-09-09-a-las-20.21.59_08d1f095-AVLbEN72beFpx1Ny.jpg`}
          overlay={['#1D1E20', 0.54]} className="bg-[#0f1011]" label="The Team">
          <Center y={64}><h2 className="text-[34px] md:text-[48px] leading-[1.3] font-semibold text-white">The Team</h2></Center>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 md:contents">
            {TEAM.map(m => (
              <TeamCard key={m.name} {...m} />
            ))}
          </div>
        </Section>

        {/* Spotify album */}
        <section aria-label="The Catalogue of Sexual Anxieties — Spotify" className="bg-black md:h-[419px]">
          <div className="mx-auto max-w-[603px] px-5 md:px-0 py-6 md:pt-[24px] md:pb-0">
            <iframe src="https://open.spotify.com/embed/album/33krTtD7zSYzrBvEYBqIQe"
              title="The Catalogue of Sexual Anxieties — The Hysterical Ladies (Spotify)"
              className="block w-full h-[362px] border-0 rounded-[12px]"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
          </div>
        </section>

      </main>
      <Footer content={en} />
    </>
  )
}

function TeamCard({ name, role, src, img, cap }: (typeof TEAM)[number]) {
  const [ix, iy, iw, ih] = img
  const [cx, cy, cw] = cap
  return (
    <>
      {/* Mobile: photo with caption overlapping its bottom edge */}
      <figure className="md:hidden relative mx-auto w-[80%] max-w-[260px]">
        <img src={`${IMG}${src}`} alt={name} loading="lazy" className="block w-full h-auto object-cover" style={{ aspectRatio: `${iw} / ${ih}` }} />
        <figcaption className="absolute -bottom-6 right-[-8%] w-[78%] bg-accent px-1 text-[16px] leading-[1.3] text-white">
          <span className="font-semibold">{name}</span><br /><em>{role}</em>
        </figcaption>
      </figure>
      {/* Desktop: photo and red caption box at their measured positions */}
      <Pos x={ix} y={iy} w={iw} className="hidden md:block">
        <img src={`${IMG}${src}`} alt={name} loading="lazy" className="block w-full h-auto object-cover" style={{ aspectRatio: `${iw} / ${ih}` }} />
      </Pos>
      <Pos x={cx} y={cy} w={cw} className="hidden md:block">
        <p className="bg-accent text-[18px] leading-[23.4px] text-white">
          <span className="font-semibold">{name}</span><br /><em className="font-normal">{role}</em>
        </p>
      </Pos>
    </>
  )
}
