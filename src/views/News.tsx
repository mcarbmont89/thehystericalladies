import type { ReactNode } from 'react'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import { Section, Pos, Center, PageTitle, Photo, Embed, Stack } from '@/components/Measured'
import type { Lang } from '@/i18n/site'


const IMG = '/images/'

function Ext({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={`underline underline-offset-4 ${className}`}>{children}</a>
}

const BILLETREDUC = 'https://www.billetreduc.com/spectacle/the-catalogue-of-sexual-anxieties-355517'
const BEYOND = 'https://www.beyondthecurtain.co.uk/2024/09/the-catalogue-of-sexual-anxieties.html'
const INFO_EDM = 'https://infoedmonton.com/article/fringe-show-recommendations-2023-ongoing/'
const GAZETTE = 'https://www.stalbertgazette.com/2023-fringe-fest/fringe-review-the-catalogue-of-sexual-anxieties-7436547'

/** Publication logo placed left of the review column, offset from its credit line as measured on the original. */
type Logo = { src: string; alt: string; w: number; h: number; dy: number; gap: number }
const COL = 562 // width of the review column the logos hang off

/** Bold, italic, underlined attribution line: "— Source". */
function Credit({ href, logo, children }: { href?: string; logo?: Logo; children: ReactNode }) {
  return (
    <div className="relative">
      <p className="font-black italic">
        —{' '}{href ? <Ext href={href}>{children}</Ext> : <span className="underline underline-offset-4">{children}</span>}
      </p>
      {logo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={IMG + logo.src} alt={logo.alt} loading="lazy"
          className="hidden md:block absolute object-cover"
          style={{ top: logo.dy, right: `${100 + (logo.gap / COL) * 100}%`, width: `${(logo.w / COL) * 100}%`, aspectRatio: `${logo.w} / ${logo.h}` }} />
      )}
    </div>
  )
}

const block = 'text-[18px] md:text-[24px] leading-[1.3] text-white text-justify'
const heading = 'text-[20px] md:text-[24px] leading-[1.3] font-black text-white'

const LOGO = {
  clowns:     { src: 'otbc-kgHdzcUHUaBEzo2P.jpeg', alt: 'There Ought To Be Clowns', w: 288, h: 145, dy: -10, gap: 90 },
  pub:        { src: 'lptm-DVHy0MPphTTP3h2R.jpeg', alt: 'London Pub Theatre Magazine', w: 297, h: 163, dy: -121, gap: 86 },
  everything: { src: 'et-removebg-preview-UMHa7BhEvCtqoC8F.png', alt: 'Everything Theatre', w: 190, h: 189, dy: -177, gap: 144 },
  peg:        { src: 'thepeg-EzATNeRhxQzlRYhm.png', alt: 'The PEG Reviews', w: 226, h: 189, dy: -210, gap: 126 },
}
const CLOWNS = 'https://oughttobeclowns.com/2024/09/review-the-catalogue-of-sexual-anxieties-white-bear-theatre.html/'
const PUB = 'https://www.londonpubtheatres.com/review-the-catalogue-of-sexual-anxieties-at-white-bear-theatre-27-28-september-2024'
const EVERYTHING = 'https://everything-theatre.co.uk/2024/09/review-the-catalogue-of-sexual-insecurities-white-bear-theatre/'
const ST_ALBERT = 'https://www.stalbertgazette.com/2023-fringe-fest/all-eyes-are-on-the-fringe-7406586'
const TWELFTH = 'https://12thnight.ca/2023/08/19/lets-play-whos-the-deviant-the-catalogue-of-sexual-anxieties-a-fringe-review/'

/* Paris and London reviews in English, as on the English and Spanish originals. */
const PARIS_EN: ReactNode[] = [
  <p key="p1">&quot;A bold, witty, and unashamed exploration of female sexuality. It&apos;s impossible not to laugh out loud and reflect deeply.&quot;</p>,
  <p key="p2">&quot;The actresses tackle sometimes difficult subjects with great sensitivity and humor. I laughed, I was moved, and I reflected. Thank you for this moment!&quot;</p>,
  <p key="p3">&quot;A liberating experience wrapped in humor and wit, delivered by a trio of incredibly talented women. A must-see!&quot;</p>,
  <p key="p4">&quot;We experience every emotion. The Hysterical Ladies manage to make us laugh while making us reflect on rarely discussed topics.&quot;</p>,
]
const LONG_EN: ReactNode[] = [
  <p key="l1">“Nothing is off the table and (...) there’s an essential balance to Ines Amoura’s production that really works. (...) This seems to be a very personal show for the women involved, and they are not afraid to be vulnerable. (...) They manage to get the balance right between being genuine and also funny and entertaining”</p>,
  <Credit key="l2" href={CLOWNS} logo={LOGO.clowns}>There Ought To Be Clowns</Credit>,
  <p key="l3" className="italic">‘Hilarious and stimulating, the Hysterical Ladies are like Loose Women on steroids.’ <span className="not-italic">★★★★</span></p>,
  <p key="l4">“The trio embrace these otherwise unarticulated topics with a refreshing unabashedness. I found this cabaret / musical / comedy to be surprisingly insightful and a tad emotional. The direction by Ines Amoura and choreography by Mallory Cheminet is seamless, balancing several different theatrical elements without any of them overwhelming the production as a whole. (...)”</p>,
  <Credit key="l5" href={PUB} logo={LOGO.pub}>London Pub Theatre Magazine</Credit>,
  <p key="l6" className="italic">&apos;A layered and insightful slice of musical cabaret, which explores an impressive variety of topics.&apos;<br /><span className="not-italic">★★★★</span></p>,
  <p key="l7">“It’s an impressively unpredictable creation. (...) (Everything) adds up to a performance that consistently fascinates with its inventive approach to topics that some may find a little uncomfortable, but which are handled in a considerate and thoughtful manner. This has been a production I’ve been recommending to everyone I know since I left the auditorium.&quot;</p>,
  <Credit key="l8" href={EVERYTHING} logo={LOGO.everything}>Everything Theatre</Credit>,
  <p key="l9" className="italic">&apos;Let’s Talk About Sex&apos;<br /><span className="not-italic">★★★</span></p>,
  <p key="l10">“This is a fun romp through an entertaining selection of sexual anxieties. They make charming and witty guides through the labyrinthine world of sex and its challenges. (...) We are treated to the personal stories of each of the ladies and their relationships with sex, men and everything in between. (...) and they are not afraid to be vulnerable and share their worries.”</p>,
  <Credit key="l11" logo={LOGO.peg}>The PEG Reviews</Credit>,
]

type Copy = {
  title: string
  paris: ReactNode[]
  london: ReactNode[]
  /** Top of the long review column and section height: the Spanish London block is longer. */
  longY: number; reviewsH: number
  long: ReactNode[]
  edmHeading: string
  edm: ReactNode[]
  infoDate: string
  stAlbertQuote: string
  stAlbertCredit: string
  deviant: string
  fringeReview?: string
  liz: string
}

const T: Record<Lang, Copy> = {
  fr: {
    title: 'News & Critiques',
    paris: [
      <p key="p1">&quot;Une exploration audacieuse, spirituelle et décomplexée de la sexualité féminine. Impossible de ne pas rire aux éclats et de ne pas réfléchir profondément.&quot;</p>,
      <p key="p2">&quot;Les actrices abordent des sujets parfois difficiles avec une grande sensibilité et beaucoup d&apos;humour. J&apos;ai ri, j&apos;ai été émue et j&apos;ai réfléchi. Merci pour ce moment ! &quot;</p>,
      <p key="p3">&quot;Une expérience libératrice, empreinte d&apos;humour et d&apos;esprit, portée par un trio de femmes incroyablement talentueuses. À voir absolument ! &quot;</p>,
      <p key="p4">&quot;On ressent toutes les émotions. Les Hysterical Ladies réussissent à nous faire rire tout en nous amenant à réfléchir à des sujets rarement abordés. &quot;</p>,
    ],
    london: [
      <p key="w1">“Hilarant, introspectif et absolument rafraîchissant. Un vrai sujet de conversation !”</p>,
      <p key="w2" className="font-black">— Audience Member, London</p>,
      <p key="w3">&quot;Une expérience inoubliable qui aborde des sujets tabous avec humour et finesse. L&apos;alchimie entre les artistes est électrique.!&quot;</p>,
      <Credit key="w4" href={BEYOND}>Beyond the curtain</Credit>,
    ],
    longY: 1481, reviewsH: 3055,
    long: [
      <p key="l1">“Rien n’est tabou, et la mise en scène d’Inès Amoura trouve le juste équilibre entre sincérité et folie. C’est personnel, c’est vulnérable, et c’est foutrement drôle !”</p>,
      <Credit key="l2" href={CLOWNS} logo={LOGO.clowns}>There Ought To Be Clowns</Credit>,
      <p key="l3" className="italic">&apos;Hilarantes et stimulantes, les Hysterical Ladies sont comme Loose Women sous stéroïdes.&apos;&apos; <span className="not-italic">★★★★</span></p>,
      <p key="l4">“Le trio aborde sans filtre des sujets qu’on n’ose même pas penser tout haut — et avec un culot rafraîchissant ! Un cabaret / comédie musicale / stand-up étonnamment profond… et même un peu émouvant.”</p>,
      <Credit key="l5" href={PUB} logo={LOGO.pub}>London  Pub Theatre Magazine</Credit>,
      <p key="l6" className="italic">&apos;Un spectacle de cabaret musical riche et perspicace, qui explore une impressionnante variété de sujets.&apos;<br /><span className="not-italic">★★★★</span></p>,
      <p key="l7">“Une création aussi imprévisible qu’un orgasme surprise ! Le tout forme un spectacle fascinant par son audace et son inventivité — surtout sur des sujets qui mettent certains mal à l’aise… mais ici, tout est traité avec tact, humour et intelligence.&quot;</p>,
      <Credit key="l8" href={EVERYTHING} logo={LOGO.everything}>Everything Theatre</Credit>,
      <p key="l9" className="italic">&apos;Parlons de sexe&apos;<br /><span className="not-italic">★★★</span></p>,
      <p key="l10">“C’est une escapade divertissante à travers une sélection divertissante d&apos;angoisses liées à la sexualité. Ces femmes nous guident avec charme et humour dans le monde labyrinthique du sexe et ses défis. Nous découvrons les histoires personnelles de chacune d&apos;elles et leur relation avec le sexe, les hommes et tout ce qui s&apos;y rapporte.”</p>,
      <Credit key="l11" logo={LOGO.peg}>The PEG Reviews</Credit>,
    ],
    edmHeading: 'Recommendations de Spectacles 2023:',
    edm: [
      <p key="e1">Ce spectacle audacieux explore les vies intimes de trois femmes venant de différents pays, révélant un fil conducteur d&apos;expériences et de défis partagés.</p>,
      <p key="e2"><em>The Hysterical Ladies</em> mettent en lumière leurs histoires personnelles, secrets cachés, et faits historiques sur la sexualité. Elles illustrent les luttes et absurdités intemporelles que les femmes affrontent à travers les époques et les cultures, avec une combinaison d&apos;esprit et de sensibilité pour souligner l&apos;universalité de ces expériences.</p>,
      <p key="e3">Elles exploitent leur talent vocal tout au long de la performance grâce à des chansons originales. Elles n’hésitent pas à aborder des sujets tabous, mêlant divertissement et réflexion significative. Vous êtes certain d’apprendre une ou deux choses.</p>,
    ],
    infoDate: '21 août 2023 : INFO EDMONTON',
    stAlbertQuote: 'Si vous vous êtes déjà demandé comment les femmes gèrent leur sexualité, ne manquez pas The Catalogue of Sexual Anxieties',
    stAlbertCredit: 'Publié le 24 août 2023 par St Albert Gazette',
    deviant: '"Jouons à \'Qui est le déviant ?"',
    liz: 'Publié le 19 août 2023 par Liz Nichols:12thnight',
  },
  en: {
    title: 'News & Reviews',
    paris: PARIS_EN,
    london: [
      <p key="w1">“Hilarious, self-reflective, and utterly refreshing. A true conversation starter!”</p>,
      <p key="w2" className="font-black">— Audience Member, London</p>,
      <p key="w3">&quot;An unforgettable experience that tackles taboo subjects with humour and grace. The chemistry between the performers is electric!&quot;</p>,
      <Credit key="w4" href={BEYOND}>Beyond the Curtain</Credit>,
    ],
    longY: 1481, reviewsH: 3354,
    long: LONG_EN,
    edmHeading: 'Fringe Show Recommendations 2023:',
    edm: [
      <p key="e1">This daring show delves into the intimate lives of three women from different countries, revealing a common thread of shared experiences and challenges.</p>,
      <p key="e2"><em>The Hysterical Ladies</em> highlight their true stories, hidden secrets, and historical sex facts that showcase the enduring struggles and absurdities faced by women across time and cultures, using wit and sensitivity to emphasise the universality of these experiences.</p>,
      <p key="e3">While the show is a touch long, they make strong use of their vocals throughout the show with original songs and don’t shy away from taboo subjects, blending entertainment with meaningful reflection. You’re sure to learn a thing or two.</p>,
    ],
    infoDate: 'August 21, 2023: INFO EDMONTON',
    stAlbertQuote: 'If you’ve ever wondered how women deal with their sexuality, check out The Catalogue of Sexual Anxieties',
    stAlbertCredit: 'Posted on Aug 24, 2023, by St Albert Gazette',
    deviant: '"Let´s play \'Who\'s the deviant?"',
    fringeReview: 'A FRINGE REVIEW',
    liz: 'Posted on Aug 19, 2023, by Liz Nichols:12thnight',
  },
  es: {
    title: 'Noticias & Reseñas',
    paris: PARIS_EN,
    london: [
      <p key="w1">“Hilarious, self-reflective, and utterly refreshing. A true conversation starter!”</p>,
      <p key="w2" className="font-black">— Audience Member, London</p>,
      <p key="w3">&quot;An unforgettable experience that tackles taboo subjects with humour and grace. The chemistry between the performers is electric!&quot;</p>,
      <Credit key="w4">The London Theatre Journal</Credit>,
      <p key="w5">&quot;A hilarious and thought-provoking show that tackles taboo subjects with brilliance and originality. These ladies have created a unique piece of theater.&quot;</p>,
      <Credit key="w6">London Theatre Review</Credit>,
    ],
    longY: 1700, reviewsH: 3573,
    long: LONG_EN,
    edmHeading: 'Recomendación de espectáculos 2023:',
    edm: [
      <p key="e1">Este espectáculo audaz explora las vidas íntimas de tres mujeres provenientes de distintos países, revelando un hilo conductor de experiencias y desafíos compartidos.</p>,
      <p key="e2"><em>The Hysterical Ladies</em> ponen en relieve sus historias personales, secretos ocultos y hechos históricos sobre la sexualidad. Ilustran las luchas y absurdos atemporales a los que se enfrentan las mujeres a lo largo de las épocas y culturas, con una combinación de ingenio y sensibilidad para destacar la universalidad de estas experiencias.</p>,
      <p key="e3">Aprovechan su talento vocal a lo largo de toda la actuación gracias a canciones originales. No dudan en abordar temas tabú, combinando el entretenimiento con una reflexión significativa. Seguro que aprenderás una o dos cosas.</p>,
    ],
    infoDate: '21 de agosto 2023 : INFO EDMONTON',
    stAlbertQuote: 'Si alguna vez te has preguntado cómo las mujeres manejan su sexualidad, no te pierdas The Catalogue of Sexual Anxieties',
    stAlbertCredit: '17 de agosto : Saint Albert gazette',
    deviant: '"Jouons à \'Qui est le déviant ?"',
    liz: 'Publicado el 14 de agosto de 2023 por Liz Nichols',
  },
}

// Measured on hystericalladies.net/actualites (1234px layout).
export default function News({ lang }: { lang: Lang }) {
  const t = T[lang]
  return (
    <>
      <NavBar lang={lang} page="news" />
      <main id="main">

        {/* Videos */}
        <Section h={1087} first className="bg-black" label={t.title}>
          <Center y={127}><PageTitle>{t.title}</PageTitle></Center>
          <Embed x={50} y={262} w={752} h={330} src="https://www.youtube.com/embed/fQqDxsOr7rU" title="Global news interview" />
          <Pos x={766} y={407} w={400}>
            <p className="text-[24px] md:text-[32px] leading-[1.3] font-semibold italic text-white text-center md:text-left">Global News Interview</p>
          </Pos>
          <Pos x={149} y={725} w={400} className="order-last md:order-none">
            <p className="text-[24px] md:text-[32px] leading-[1.3] font-semibold italic text-white text-center md:text-left">CTV News Feature</p>
          </Pos>
          <Embed x={645} y={601} w={584} h={330} src="https://www.youtube.com/embed/jk6OQQ8Br-g" title="Media lunch interview August 9th 2023" />
        </Section>

        {/* Paris + London reviews */}
        <Section h={t.reviewsH} className="bg-[#080808]" label="Paris / London">
          <Pos x={113} y={49} w={551}>
            <h2 className={heading}><Ext href={BILLETREDUC}>Paris Essaïon Théâtre 2024</Ext>:</h2>
          </Pos>
          <Pos x={108} y={120} w={562}>
            <Stack className={block} items={[...t.paris, <Credit key="c" href={BILLETREDUC}>BilletRéduc, Paris</Credit>]} />
          </Pos>
          <Photo x={735} y={169} w={480} h={416} src={`${IMG}bannerparis-Y4LJ770wMNuO78q6.png`} alt="The Catalogue of Sexual Anxieties — Théâtre Essaïon, Paris" />

          <Pos x={678} y={914} w={551}>
            <h2 className={heading}><Ext href={BEYOND}>London WBT Theatre 2024</Ext>:</h2>
          </Pos>
          <Pos x={635} y={1043} w={580}>
            <Stack className={`${block} italic`} items={t.london} />
          </Pos>
          <Photo x={108} y={991} w={480} h={411} src={`${IMG}banner1-A3QJb5jJoNcRLpRJ.png`} alt="The Catalogue of Sexual Anxieties — White Bear Theatre, London" />

          {/* Long review column; each publication logo is anchored to its credit line, as on the original */}
          <Pos x={623} y={t.longY} w={562}>
            <Stack className={block} items={t.long} />
          </Pos>
        </Section>

        {/* Edmonton 2023 */}
        <Section h={1813} className="bg-[#080808]" label="Edmonton 2023">
          <Pos x={108} y={89} w={551}>
            <h2 className={heading}><Ext href={INFO_EDM}>{t.edmHeading}</Ext></h2>
          </Pos>
          <Pos x={108} y={168} w={562}>
            <Stack gap={32} className="text-[16px] leading-[24px] text-white text-justify" items={t.edm} />
          </Pos>
          <Pos x={108} y={563} w={435}>
            <p className="text-[20px] md:text-[24px] font-semibold italic text-white md:whitespace-nowrap">
              <Ext href={INFO_EDM}>{t.infoDate}</Ext>
            </p>
          </Pos>
          <Photo x={807} y={62} w={412} h={618} src={`${IMG}captura-de-pantalla-2024-09-05-a-la-s-19.11.16-d95gaWvZgXF7EPk8.png`} alt="Info Edmonton — Fringe show recommendations 2023" />

          <Photo x={108} y={800} w={480} h={321} src={`${IMG}august-9-2023-photo-1-YbN9k2axXXcq0qrB.jpg`} alt="The Hysterical Ladies — Edmonton Fringe 2023" />
          <Pos x={617} y={824} w={579}>
            <p className="text-[22px] md:text-[32px] leading-[1.3] font-bold italic text-white">
              <Ext href={GAZETTE} className="no-underline">&quot;</Ext>{t.stAlbertQuote}<Ext href={GAZETTE} className="no-underline">.&quot;</Ext>
            </p>
          </Pos>
          <Pos x={623} y={1025} w={581}>
            <p className="text-[18px] md:text-[24px] font-semibold italic text-white">
              <Ext href={ST_ALBERT}>{t.stAlbertCredit}</Ext>
            </p>
          </Pos>

          <Photo x={764} y={1185} w={377} h={583} src={`${IMG}a8c6a51a-1335-4650-a7fa-c187f25e41b8-mxB7NGMq1gfQkx22.JPEG`} alt="The Hysterical Ladies — St Albert Gazette" />
          <Pos x={108} y={1404} w={579}>
            <p className="text-[22px] md:text-[32px] leading-[1.3] font-bold text-white">{t.deviant}</p>
            {t.fringeReview && <p className="text-[18px] md:text-[24px] leading-[1.3] font-bold text-white">{t.fringeReview}</p>}
          </Pos>
          <Pos x={108} y={t.fringeReview ? 1530 : 1490} w={606}>
            <p className="text-[18px] md:text-[24px] font-black italic text-white">
              <Ext href={TWELFTH}>{t.liz}</Ext>
            </p>
          </Pos>
        </Section>

      </main>
      <Footer lang={lang} />
    </>
  )
}
