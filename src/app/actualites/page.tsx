import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import { Section, Pos, Center, PageTitle, Photo, Embed, Stack } from '@/components/Measured'
import en from '@/data/en'

export const metadata: Metadata = {
  title: 'The Hysterical Ladies Musical Cabaret News Updates | The Hysterical Ladies',
  description: en.meta.description,
}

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

// Measured on hystericalladies.net/actualites (1234px layout).
export default function NewsPage() {
  return (
    <>
      <NavBar links={en.nav} currentLang="en" currentPath="/actualites" />
      <main id="main">

        {/* Videos */}
        <Section h={1087} first className="bg-black" label="News & Reviews">
          <Center y={127}><PageTitle>News &amp; Reviews</PageTitle></Center>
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
        <Section h={3354} className="bg-[#080808]" label="Paris and London reviews">
          <Pos x={113} y={49} w={551}>
            <h2 className={heading}><Ext href={BILLETREDUC}>Paris Essaïon Théâtre 2024</Ext>:</h2>
          </Pos>
          <Pos x={108} y={120} w={562}>
            <Stack className={block} items={[
              <p>&quot;A bold, witty, and unashamed exploration of female sexuality. It&apos;s impossible not to laugh out loud and reflect deeply.&quot;</p>,
              <p>&quot;The actresses tackle sometimes difficult subjects with great sensitivity and humor. I laughed, I was moved, and I reflected. Thank you for this moment!&quot;</p>,
              <p>&quot;A liberating experience wrapped in humor and wit, delivered by a trio of incredibly talented women. A must-see!&quot;</p>,
              <p>&quot;We experience every emotion. The Hysterical Ladies manage to make us laugh while making us reflect on rarely discussed topics.&quot;</p>,
              <Credit href={BILLETREDUC}>BilletRéduc, Paris</Credit>,
            ]} />
          </Pos>
          <Photo x={735} y={169} w={480} h={416} src={`${IMG}bannerparis-Y4LJ770wMNuO78q6.png`} alt="The Catalogue of Sexual Anxieties — Théâtre Essaïon, Paris" />

          <Pos x={678} y={914} w={551}>
            <h2 className={heading}><Ext href={BEYOND}>London WBT Theatre 2024</Ext>:</h2>
          </Pos>
          <Pos x={635} y={1043} w={580}>
            <Stack className={`${block} italic`} items={[
              <p>“Hilarious, self-reflective, and utterly refreshing. A true conversation starter!”</p>,
              <p className="font-black">— Audience Member, London</p>,
              <p>&quot;An unforgettable experience that tackles taboo subjects with humour and grace. The chemistry between the performers is electric!&quot;</p>,
              <Credit href={BEYOND}>Beyond the Curtain</Credit>,
            ]} />
          </Pos>
          <Photo x={108} y={991} w={480} h={411} src={`${IMG}banner1-A3QJb5jJoNcRLpRJ.png`} alt="The Catalogue of Sexual Anxieties — White Bear Theatre, London" />

          {/* Long review column; each publication logo is anchored to its credit line, as on the original */}
          <Pos x={623} y={1481} w={562}>
            <Stack className={block} items={[
              <p>“Nothing is off the table and (...) there’s an essential balance to Ines Amoura’s production that really works. (...) This seems to be a very personal show for the women involved, and they are not afraid to be vulnerable. (...) They manage to get the balance right between being genuine and also funny and entertaining”</p>,
              <Credit href="https://oughttobeclowns.com/2024/09/review-the-catalogue-of-sexual-anxieties-white-bear-theatre.html/"
                logo={{ src: 'otbc-kgHdzcUHUaBEzo2P.jpeg', alt: 'There Ought To Be Clowns', w: 288, h: 145, dy: -10, gap: 90 }}>There Ought To Be Clowns</Credit>,
              <p className="italic">‘Hilarious and stimulating, the Hysterical Ladies are like Loose Women on steroids.’ <span className="not-italic">★★★★</span></p>,
              <p>“The trio embrace these otherwise unarticulated topics with a refreshing unabashedness. I found this cabaret / musical / comedy to be surprisingly insightful and a tad emotional. The direction by Ines Amoura and choreography by Mallory Cheminet is seamless, balancing several different theatrical elements without any of them overwhelming the production as a whole. (...)”</p>,
              <Credit href="https://www.londonpubtheatres.com/review-the-catalogue-of-sexual-anxieties-at-white-bear-theatre-27-28-september-2024"
                logo={{ src: 'lptm-DVHy0MPphTTP3h2R.jpeg', alt: 'London Pub Theatre Magazine', w: 297, h: 163, dy: -121, gap: 86 }}>London Pub Theatre Magazine</Credit>,
              <p className="italic">&apos;A layered and insightful slice of musical cabaret, which explores an impressive variety of topics.&apos;<br /><span className="not-italic">★★★★</span></p>,
              <p>“It’s an impressively unpredictable creation. (...) (Everything) adds up to a performance that consistently fascinates with its inventive approach to topics that some may find a little uncomfortable, but which are handled in a considerate and thoughtful manner. This has been a production I’ve been recommending to everyone I know since I left the auditorium.&quot;</p>,
              <Credit href="https://everything-theatre.co.uk/2024/09/review-the-catalogue-of-sexual-insecurities-white-bear-theatre/"
                logo={{ src: 'et-removebg-preview-UMHa7BhEvCtqoC8F.png', alt: 'Everything Theatre', w: 190, h: 189, dy: -177, gap: 144 }}>Everything Theatre</Credit>,
              <p className="italic">&apos;Let’s Talk About Sex&apos;<br /><span className="not-italic">★★★</span></p>,
              <p>“This is a fun romp through an entertaining selection of sexual anxieties. They make charming and witty guides through the labyrinthine world of sex and its challenges. (...) We are treated to the personal stories of each of the ladies and their relationships with sex, men and everything in between. (...) and they are not afraid to be vulnerable and share their worries.”</p>,
              <Credit logo={{ src: 'thepeg-EzATNeRhxQzlRYhm.png', alt: 'The PEG Reviews', w: 226, h: 189, dy: -210, gap: 126 }}>The PEG Reviews</Credit>,
            ]} />
          </Pos>
        </Section>

        {/* Edmonton 2023 */}
        <Section h={1813} className="bg-[#080808]" label="Edmonton 2023">
          <Pos x={108} y={89} w={551}>
            <h2 className={heading}><Ext href={INFO_EDM}>Fringe Show Recommendations 2023:</Ext></h2>
          </Pos>
          <Pos x={108} y={168} w={562}>
            <Stack gap={32} className="text-[16px] leading-[24px] text-white text-justify" items={[
              <p>This daring show delves into the intimate lives of three women from different countries, revealing a common thread of shared experiences and challenges.</p>,
              <p><em>The Hysterical Ladies</em> highlight their true stories, hidden secrets, and historical sex facts that showcase the enduring struggles and absurdities faced by women across time and cultures, using wit and sensitivity to emphasise the universality of these experiences.</p>,
              <p>While the show is a touch long, they make strong use of their vocals throughout the show with original songs and don’t shy away from taboo subjects, blending entertainment with meaningful reflection. You’re sure to learn a thing or two.</p>,
            ]} />
          </Pos>
          <Pos x={108} y={563} w={435}>
            <p className="text-[20px] md:text-[24px] font-semibold italic text-white md:whitespace-nowrap">
              <Ext href={INFO_EDM}>August 21, 2023: INFO EDMONTON</Ext>
            </p>
          </Pos>
          <Photo x={807} y={62} w={412} h={618} src={`${IMG}captura-de-pantalla-2024-09-05-a-la-s-19.11.16-d95gaWvZgXF7EPk8.png`} alt="Info Edmonton — Fringe show recommendations 2023" />

          <Photo x={108} y={800} w={480} h={321} src={`${IMG}august-9-2023-photo-1-YbN9k2axXXcq0qrB.jpg`} alt="The Hysterical Ladies — Edmonton Fringe 2023" />
          <Pos x={617} y={824} w={579}>
            <p className="text-[22px] md:text-[32px] leading-[1.3] font-bold italic text-white">
              <Ext href={GAZETTE} className="no-underline">&quot;</Ext>If you’ve ever wondered how women deal with their sexuality, check out The Catalogue of Sexual Anxieties<Ext href={GAZETTE} className="no-underline">.&quot;</Ext>
            </p>
          </Pos>
          <Pos x={623} y={1025} w={581}>
            <p className="text-[18px] md:text-[24px] font-semibold italic text-white">
              <Ext href="https://www.stalbertgazette.com/2023-fringe-fest/all-eyes-are-on-the-fringe-7406586">Posted on Aug 24, 2023, by St Albert Gazette</Ext>
            </p>
          </Pos>

          <Photo x={764} y={1185} w={377} h={583} src={`${IMG}a8c6a51a-1335-4650-a7fa-c187f25e41b8-mxB7NGMq1gfQkx22.JPEG`} alt="The Hysterical Ladies — St Albert Gazette" />
          <Pos x={108} y={1404} w={579}>
            <p className="text-[22px] md:text-[32px] leading-[1.3] font-bold text-white">
              &quot;Let´s play &apos;Who&apos;s the deviant?&quot;
            </p>
            <p className="text-[18px] md:text-[24px] leading-[1.3] font-bold text-white">A FRINGE REVIEW</p>
          </Pos>
          <Pos x={108} y={1530} w={606}>
            <p className="text-[18px] md:text-[24px] font-black italic text-white">
              <Ext href="https://12thnight.ca/2023/08/19/lets-play-whos-the-deviant-the-catalogue-of-sexual-anxieties-a-fringe-review/">Posted on Aug 19, 2023, by Liz Nichols:12thnight</Ext>
            </p>
          </Pos>
        </Section>

      </main>
      <Footer content={en} />
    </>
  )
}
