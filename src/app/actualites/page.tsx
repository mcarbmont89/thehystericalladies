import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import { Section, Pos, Center, PageTitle, Photo, Embed, Stack } from '@/components/Measured'
import fr from '@/data/fr'

export const metadata: Metadata = {
  title: 'The Hysterical Ladies Musical Cabaret News Updates | The Hysterical Ladies',
  description: fr.meta.description,
}

const IMG = '/images/'

function Ext({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={`underline underline-offset-4 ${className}`}>{children}</a>
}

/** Bold, italic, underlined attribution line: "— Source". */
function Credit({ href, children }: { href?: string; children: ReactNode }) {
  return (
    <p className="font-black italic">
      —{' '}{href ? <Ext href={href}>{children}</Ext> : <span className="underline underline-offset-4">{children}</span>}
    </p>
  )
}

const block = 'text-[18px] md:text-[24px] leading-[1.3] text-white text-justify'
const heading = 'text-[20px] md:text-[24px] leading-[1.3] font-black text-white'

// Measured on hystericalladies.net/actualites (1234px layout).
export default function NewsPage() {
  return (
    <>
      <NavBar links={fr.nav} currentLang="fr" currentPath="/actualites" />
      <main id="main">

        {/* Videos */}
        <Section h={1087} first className="bg-black" label="News & Critiques">
          <Center y={127}><PageTitle>News &amp; Critiques</PageTitle></Center>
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
        <Section h={3055} className="bg-[#080808]" label="Critiques Paris et Londres">
          <Pos x={113} y={49} w={551}>
            <h2 className={heading}><Ext href="https://www.billetreduc.com/spectacle/the-catalogue-of-sexual-anxieties-355517">Paris Essaïon Théâtre 2024</Ext>:</h2>
          </Pos>
          <Pos x={108} y={120} w={562}>
            <Stack className={block} items={[
              [0,   <p>&quot;Une exploration audacieuse, spirituelle et décomplexée de la sexualité féminine. Impossible de ne pas rire aux éclats et de ne pas réfléchir profondément.&quot;</p>],
              [156, <p>&quot;Les actrices abordent des sujets parfois difficiles avec une grande sensibilité et beaucoup d&apos;humour. J&apos;ai ri, j&apos;ai été émue et j&apos;ai réfléchi. Merci pour ce moment ! &quot;</p>],
              [313, <p>&quot;Une expérience libératrice, empreinte d&apos;humour et d&apos;esprit, portée par un trio de femmes incroyablement talentueuses. À voir absolument ! &quot;</p>],
              [470, <p>&quot;On ressent toutes les émotions. Les Hysterical Ladies réussissent à nous faire rire tout en nous amenant à réfléchir à des sujets rarement abordés. &quot;</p>],
              [626, <Credit href="https://www.billetreduc.com/spectacle/the-catalogue-of-sexual-anxieties-355517">BilletRéduc, Paris</Credit>],
            ]} />
          </Pos>
          <Photo x={735} y={169} w={480} h={416} src={`${IMG}bannerparis-Y4LJ770wMNuO78q6.png`} alt="The Catalogue of Sexual Anxieties — Théâtre Essaïon, Paris" />

          <Pos x={678} y={914} w={551}>
            <h2 className={heading}><Ext href="https://www.beyondthecurtain.co.uk/2024/09/the-catalogue-of-sexual-anxieties.html">London WBT Theatre 2024</Ext>:</h2>
          </Pos>
          <Pos x={635} y={1043} w={580}>
            <Stack className={`${block} italic`} items={[
              [0,   <p>“Hilarant, introspectif et absolument rafraîchissant. Un vrai sujet de conversation !”</p>],
              [62,  <p className="font-black">— Audience Member, London</p>],
              [125, <p>&quot;Une expérience inoubliable qui aborde des sujets tabous avec humour et finesse. L&apos;alchimie entre les artistes est électrique.!&quot;</p>],
              [250, <Credit href="https://www.beyondthecurtain.co.uk/2024/09/the-catalogue-of-sexual-anxieties.html">Beyond the curtain</Credit>],
            ]} />
          </Pos>
          <Photo x={108} y={991} w={480} h={411} src={`${IMG}banner1-A3QJb5jJoNcRLpRJ.png`} alt="The Catalogue of Sexual Anxieties — White Bear Theatre, London" />

          <Pos x={623} y={1481} w={562}>
            <Stack className={block} items={[
              [0,    <p>“Rien n’est tabou, et la mise en scène d’Inès Amoura trouve le juste équilibre entre sincérité et folie. C’est personnel, c’est vulnérable, et c’est foutrement drôle !”</p>],
              [125,  <Credit href="https://oughttobeclowns.com/2024/09/review-the-catalogue-of-sexual-anxieties-white-bear-theatre.html/">There Ought To Be Clowns</Credit>],
              [250,  <p className="italic">&apos;Hilarantes et stimulantes, les Hysterical Ladies sont comme Loose Women sous stéroïdes.&apos;&apos; <span className="not-italic">★★★★</span></p>],
              [382,  <p>“Le trio aborde sans filtre des sujets qu’on n’ose même pas penser tout haut — et avec un culot rafraîchissant ! Un cabaret / comédie musicale / stand-up étonnamment profond… et même un peu émouvant.”</p>],
              [538,  <Credit href="https://www.londonpubtheatres.com/review-the-catalogue-of-sexual-anxieties-at-white-bear-theatre-27-28-september-2024">London  Pub Theatre Magazine</Credit>],
              [663,  <p className="italic">&apos;Un spectacle de cabaret musical riche et perspicace, qui explore une impressionnante variété de sujets.&apos;<br /><span className="not-italic">★★★★</span></p>],
              [821,  <p>“Une création aussi imprévisible qu’un orgasme surprise ! Le tout forme un spectacle fascinant par son audace et son inventivité — surtout sur des sujets qui mettent certains mal à l’aise… mais ici, tout est traité avec tact, humour et intelligence.&quot;</p>],
              [1008, <Credit href="https://everything-theatre.co.uk/2024/09/review-the-catalogue-of-sexual-insecurities-white-bear-theatre/">Everything Theatre</Credit>],
              [1103, <p className="italic">&apos;Parlons de sexe&apos;<br /><span className="not-italic">★★★</span></p>],
              [1196, <p>“C’est une escapade divertissante à travers une sélection divertissante d&apos;angoisses liées à la sexualité. Ces femmes nous guident avec charme et humour dans le monde labyrinthique du sexe et ses défis. Nous découvrons les histoires personnelles de chacune d&apos;elles et leur relation avec le sexe, les hommes et tout ce qui s&apos;y rapporte.”</p>],
              [1446, <Credit>The PEG Reviews</Credit>],
            ]} />
          </Pos>
          <Photo x={245} y={1596} w={288} h={145} src={`${IMG}otbc-kgHdzcUHUaBEzo2P.jpeg`} alt="There Ought To Be Clowns" className="hidden md:block" />
          <Photo x={240} y={1898} w={297} h={163} src={`${IMG}lptm-DVHy0MPphTTP3h2R.jpeg`} alt="London Pub Theatre Magazine" className="hidden md:block" />
          <Photo x={289} y={2312} w={190} h={189} src={`${IMG}et-removebg-preview-UMHa7BhEvCtqoC8F.png`} alt="Everything Theatre" className="hidden md:block" />
          <Photo x={271} y={2717} w={226} h={189} src={`${IMG}thepeg-EzATNeRhxQzlRYhm.png`} alt="The PEG Reviews" className="hidden md:block" />
        </Section>

        {/* Edmonton 2023 */}
        <Section h={1813} className="bg-[#080808]" label="Edmonton 2023">
          <Pos x={108} y={95} w={551}>
            <h2 className={heading}><Ext href="https://infoedmonton.com/article/fringe-show-recommendations-2023-ongoing/">Recommendations de Spectacles 2023:</Ext></h2>
          </Pos>
          <Pos x={108} y={239} w={562}>
            <Stack className="text-[16px] leading-[24px] text-white text-justify" items={[
              [0,   <p>Ce spectacle audacieux explore les vies intimes de trois femmes venant de différents pays, révélant un fil conducteur d&apos;expériences et de défis partagés.</p>],
              [104, <p><em>The Hysterical Ladies</em> mettent en lumière leurs histoires personnelles, secrets cachés, et faits historiques sur la sexualité. Elles illustrent les luttes et absurdités intemporelles que les femmes affrontent à travers les époques et les cultures, avec une combinaison d&apos;esprit et de sensibilité pour souligner l&apos;universalité de ces expériences.</p>],
              [256, <p>Elles exploitent leur talent vocal tout au long de la performance grâce à des chansons originales. Elles n’hésitent pas à aborder des sujets tabous, mêlant divertissement et réflexion significative. Vous êtes certain d’apprendre une ou deux choses.</p>],
            ]} />
          </Pos>
          <Pos x={108} y={569} w={400}>
            <p className="text-[20px] md:text-[24px] font-semibold italic text-white">
              <Ext href="https://infoedmonton.com/article/fringe-show-recommendations-2023-ongoing/">21 août 2023 : INFO EDMONTON</Ext>
            </p>
          </Pos>
          <Photo x={807} y={62} w={412} h={618} src={`${IMG}captura-de-pantalla-2024-09-05-a-la-s-19.11.16-d95gaWvZgXF7EPk8.png`} alt="Info Edmonton — Fringe show recommendations 2023" />

          <Photo x={108} y={800} w={480} h={321} src={`${IMG}august-9-2023-photo-1-YbN9k2axXXcq0qrB.jpg`} alt="The Hysterical Ladies — Edmonton Fringe 2023" />
          <Pos x={617} y={858} w={579}>
            <p className="text-[22px] md:text-[32px] leading-[1.3] font-bold italic text-white">
              <Ext href="https://www.stalbertgazette.com/2023-fringe-fest/fringe-review-the-catalogue-of-sexual-anxieties-7436547" className="no-underline">&quot;</Ext>Si vous vous êtes déjà demandé comment les femmes gèrent leur sexualité, ne manquez pas The Catalogue of Sexual Anxieties<Ext href="https://www.stalbertgazette.com/2023-fringe-fest/fringe-review-the-catalogue-of-sexual-anxieties-7436547" className="no-underline">.&quot;</Ext>
            </p>
          </Pos>
          <Pos x={623} y={1031} w={581}>
            <p className="text-[18px] md:text-[24px] font-semibold italic text-white">
              <Ext href="https://www.stalbertgazette.com/2023-fringe-fest/all-eyes-are-on-the-fringe-7406586">Publié le 24 août 2023 par St Albert Gazette</Ext>
            </p>
          </Pos>

          <Photo x={764} y={1185} w={377} h={583} src={`${IMG}a8c6a51a-1335-4650-a7fa-c187f25e41b8-mxB7NGMq1gfQkx22.JPEG`} alt="The Hysterical Ladies — St Albert Gazette" />
          <Pos x={108} y={1412} w={579}>
            <p className="text-[22px] md:text-[32px] leading-[1.3] font-bold text-white">
              &quot;Jouons à &apos;Qui est le déviant ?&quot;
            </p>
          </Pos>
          <Pos x={108} y={1496} w={606}>
            <p className="text-[18px] md:text-[24px] font-black italic text-white">
              <Ext href="https://12thnight.ca/2023/08/19/lets-play-whos-the-deviant-the-catalogue-of-sexual-anxieties-a-fringe-review/">Publié le 19 août 2023 par Liz Nichols:12thnight</Ext>
            </p>
          </Pos>
        </Section>

      </main>
      <Footer content={fr} />
    </>
  )
}
