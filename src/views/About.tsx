/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from 'react'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import { Section, Pos, Center, PageTitle, Stack } from '@/components/Measured'
import type { Lang } from '@/i18n/site'


const IMG = '/images/'

// Measured on hystericalladies.net/a-propos (1234px layout). y is relative to the "Notre Équipe" section.
const TEAM: {
  name: string; role: Record<Lang, string>; src: string
  img: [x: number, y: number, w: number, h: number]
  cap: [x: number, y: number, w: number]
}[] = [
  { name: 'Charlotte Szabo', role: { fr: 'Autrice et comédienne', en: 'Writer', es: 'Escritora' }, src: 'image-3-dWxb7wr4eJH7PWBb.png',                         img: [108, 224, 200, 280], cap: [149, 457, 156] },
  { name: 'Marion Poli', role: { fr: 'Autrice et comédienne', en: 'Writer', es: 'Escritora' }, src: 'image-2-YX4bvzNgalSO6NpX.png',                         img: [474, 224, 200, 280], cap: [498, 457, 178] },
  { name: 'Aniqa Charania', role: { fr: 'Autrice et comédienne', en: 'Writer', es: 'Escritora' }, src: 'image-1-m6LJnr5R48uVNM1d.png',                         img: [823, 224, 200, 280], cap: [870, 457, 153] },
  { name: 'Patrice Peyrieras', role: { fr: 'Compositeur Musical', en: 'Musical Director', es: 'Director Musical' }, src: 'patrice-concert-venise_edited-AzG75DjyDXu7q4Xj.jpg',   img: [108, 716, 246, 343], cap: [161, 1001, 194] },
  { name: 'Inès Amoura', role: { fr: 'Méteure en scène', en: 'Director', es: 'Directora' }, src: 'ina-s-amoura-director-mp89Z6VxvwcRak68.JPG',          img: [464, 716, 221, 348], cap: [491, 1001, 194] },
  { name: 'YeoHyeon Jung', role: { fr: 'Stage Manager', en: 'Stage Manager', es: 'Directora de Escena' }, src: 'yeohyeon-jung---stage-manager-A1aJEQ7jR3H1OvO6.JPG',  img: [810, 717, 249, 347], cap: [865, 1001, 194] },
  { name: 'Mallory Cheminet', role: { fr: 'Chorègraphe', en: 'Choregrapher', es: 'Coreógrafo' }, src: 'mallory-cheminet---choregrapher-Yley86pyJ4CQrP4p.JPG', img: [108, 1198, 246, 453], cap: [161, 1584, 194] },
  { name: 'Jessica Rock', role: { fr: 'Pianiste', en: 'Pianist', es: 'Pianista' }, src: 'jessica-rock---pianist-Yley869167cbRRrG.JPG',          img: [454, 1198, 213, 457], cap: [473, 1584, 194] },
  { name: 'Anthony Nyro', role: { fr: 'Assistant de Production', en: 'Assistant Producer', es: 'Asistante de Producción' }, src: 'anthony-m5KbzJjZneIP5aX6.jpeg',                     img: [814, 1198, 243, 457], cap: [865, 1584, 194] },
  { name: 'Clémentine Marcès', role: { fr: "Présidente de l'association  Au Haz Art", en: 'President Au Haz Art', es: 'Présidenta Au Haz Art' }, src: 'captura-desde-2024-11-19-01-34-05-m6LwEMVgWKhrQppn.png', img: [108, 1704, 246, 452], cap: [161, 2097, 194] },
]

/* "Our Story" and the team heading, as written on the original in each language. */
const STORY: Record<Lang, { title: string; team: string; paragraphs: ReactNode[] }> = {
  fr: {
    title: 'Notre Histoire', team: 'Notre Équipe',
    paragraphs: [
      <p key="1">Un après-midi pluvieux, trois amies se sont réfugiées dans un café et se sont installées pour discuter, débattre et critiquer leur vie amoureuse. Après plusieurs tours de &quot;Est-ce que c’est moi ?&quot;, &quot;Oh, toi aussi tu as ce poil rebelle là ?&quot;, &quot;Est-ce que ta grimace quand tu jouis est aussi bizarre que la mienne ?&quot;, il est vite devenu évident à quel point nos angoisses sexuelles se recoupaient, malgré nos différences, sexuelles, culturelles et religieuses. Nous nous sommes également demandé comment les femmes à travers l’histoire avaient affronté les mêmes questions, surtout à une époque où toute pensée exprimée pouvait suffire à qualifier une femme d’&quot;hystérique&quot;.</p>,
      <p key="2">C’est ainsi qu’une idée de spectacle a commencé à germer. Notre ambition : <strong className="font-bold">normaliser l’anormal !</strong> En partageant nos propres angoisses sexuelles, nous espérions mettre en lumière des problèmes auxquels toutes les femmes font face. La vie est bien trop courte pour s’inquiéter de la taille de son vagin !</p>,
      <p key="3">Nous avons eu l’honneur de collaborer avec le compositeur reconnu Patrice Peyrieras, qui a sublimé nos paroles grâce à son génie musical.</p>,
      <p key="4"><em>Le Catalogue des Angoisses Sexuelles</em> est une pièce unique de théâtre posée sur une partition originale inspirée du jazz des années 40. Notre utilisation de la musique swing traditionnelle fait écho à la féminité hégémonique, en jouant sur le contraste entre des harmonies impeccables et des blagues bien décalées.</p>,
      <p key="5">Nous avons exploré le passé, le présent et le futur pour surmonter nos peurs sexuelles, et tout cela pour votre plaisir comique !</p>,
      <p key="6">Alors accrochez-vous, et pourquoi pas... attachez-vous aussi, pour un périple endiablé !</p>,
    ],
  },
  en: {
    title: 'Our Story', team: 'The Team',
    paragraphs: [
      <p key="1">One rainy afternoon, three friends took refuge in a coffee shop, and settled in to discuss, debate and berate our love lives (or lack thereof). After many rounds of &quot;Was it me?,&quot;Oh you get that one straggly hair there too? &quot;Does your orgasm face look as weird as mine?&quot; It soon became apparent just how many overlaps in sexual anxieties there were, despite our ethnic, sexual, cultural, and religious differences. We also pondered how women dealt with the same issues throughout history, especially given any outspoken thought could deem a woman &quot;hysterical&quot;</p>,
      <p key="2">It was here an idea for a show began to form. Our ambition was to <strong className="font-bold">normalise the abnormal!</strong> By airing out our own sexual anxieties, we hoped to bring light to issues that all women face. lifes too bloody short to worry about vagina size alone!</p>,
      <p key="3">The three of us have had the honour to collaborate with established composer Patrice Peyrieras, who elevated our lyrics with his genius</p>,
      <p key="4"><em>The Catalogue of Sexual Anxieties</em> is a unique piece of theatre with an original score inspired by The Andrews Sisters. Our use of traditional swing era music makes a commentary on hegemonic femininity, as we lean into the contrast between tight harmonies and loose jokes.</p>,
      <p key="5">We&apos;ve delved into the past present and future to conquer our sexual fears,all for your comedic pleasure!</p>,
      <p key="6">So strap in, and strap-on…for a humpy ride!</p>,
    ],
  },
  es: {
    title: 'Nuestra Historia', team: 'El equipo',
    paragraphs: [
      <p key="1">Una tarde lluviosa, tres amigas se refugiaron en un café y se sentaron a hablar, debatir y criticar sus vidas amorosas. Tras varias rondas de &quot;¿Soy yo?&quot;, &quot;Ah, ¿tú también tienes ese pelo rebelde ahí?&quot;, &quot;¿Tu cara cuando llegas también es tan rara como la mía?&quot;, pronto quedó claro cuánto se superponían nuestras ansiedades sexuales, a pesar de nuestras diferencias sexuales, culturales y religiosas.</p>,
      <p key="2">También nos preguntamos cómo las mujeres a lo largo de la historia habían enfrentado las mismas preguntas, sobre todo en una época en la que cualquier pensamiento expresado bastaba para que una mujer fuera calificada de &quot;histérica&quot;.</p>,
      <p key="3">Así fue como comenzó a germinar la idea de un espectáculo. Nuestra ambición: <strong className="font-bold">¡normalizar lo anormal!</strong> Al compartir nuestras propias ansiedades sexuales, esperábamos arrojar luz sobre problemas a los que todas las mujeres se enfrentan. ¡La vida es demasiado corta para preocuparse por el tamaño de tu vagina!</p>,
      <p key="4">Tuvimos el honor de colaborar con el reconocido compositor Patrice Peyrieras, quien elevó nuestras palabras gracias a su genio musical.</p>,
      <p key="5"><em>El Catálogo de las Ansiedades Sexuales</em> es una obra única de teatro acompañada de una partitura original inspirada en el jazz de los años 40. Nuestro uso de la música swing tradicional hace eco de la feminidad hegemónica, jugando con el contraste entre armonías impecables y chistes descaradamente irreverentes.</p>,
      <p key="6">Hemos explorado el pasado, el presente y el futuro para superar nuestros miedos sexuales, ¡y todo esto para su placer cómico!</p>,
      <p key="7">Así que agárrense, y por qué no... átese también, ¡para un viaje endiablado!</p>,
    ],
  },
}

export default function About({ lang }: { lang: Lang }) {
  const t = STORY[lang]
  return (
    <>
      <NavBar lang={lang} page="about" />
      <main id="main">

        {/* Our Story — fixed red illustration background */}
        <Section h={1537} first fixedBg bg={`${IMG}imagen-de-whatsapp-2024-09-09-a-las-20.21.59_4749e7b8-AQEpOVDo1NUBxpZy.jpg`}
          overlay={['#1D1E20', 0.42]} className="bg-[#5b0a12]" label={t.title}>
          <Center y={167}><PageTitle>{t.title}</PageTitle></Center>
          <Pos x={281} y={311} w={699}>
            <Stack gap={32} className="text-center text-[16px] leading-[24px] text-white" items={t.paragraphs} />
          </Pos>
        </Section>

        {/* The Team — dark doodle background with #1D1E20 layer at 54% */}
        <Section h={2281} bg={`${IMG}imagen-de-whatsapp-2024-09-09-a-las-20.21.59_08d1f095-AVLbEN72beFpx1Ny.jpg`}
          overlay={['#1D1E20', 0.54]} className="bg-[#0f1011]" label={t.team}>
          <Center y={64}><h2 className="text-[34px] md:text-[48px] leading-[1.3] font-semibold text-white">{t.team}</h2></Center>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 md:contents">
            {TEAM.map(m => (
              <TeamCard key={m.name} {...m} role={m.role[lang]} />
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
      <Footer lang={lang} />
    </>
  )
}

function TeamCard({ name, role, src, img, cap }: Omit<(typeof TEAM)[number], 'role'> & { role: string }) {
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
