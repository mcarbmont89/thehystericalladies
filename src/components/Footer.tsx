import type { SiteContent } from '@/data/types'

interface Props {
  content: SiteContent
}

const SOCIALS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/thecatalogueofsexualanxieties/',
    path: 'M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 2c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.2.8-.4.4-.6.7-.8 1.2-.2.4-.3 1-.4 2.1-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.2.4.4.7.6 1.2.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.2-.8.4-.4.6-.7.8-1.2.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.2-.4-.4-.7-.6-1.2-.8-.4-.2-1-.3-2.1-.4-1.2-.1-1.6-.1-4.7-.1zm0 3.4a4.4 4.4 0 1 1 0 8.8 4.4 4.4 0 0 1 0-8.8zm0 7.2a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6zm5.6-7.4a1 1 0 1 1-2.1 0 1 1 0 0 1 2.1 0z',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@auhazart',
    path: 'M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/hystericalladies',
    path: 'M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v2.9h-1.5c-1.5 0-2 .9-2 1.9V12h3.3l-.5 3.5h-2.8v8.4A12 12 0 0 0 24 12z',
  },
]

/** Footer measured on hystericalladies.net: red #D50C24, ~351px tall, two text columns + credit bottom right. */
export default function Footer({ content }: Props) {
  const { footer, contact } = content
  const arial = { fontFamily: 'Arial, Helvetica, sans-serif' }

  return (
    <footer className="bg-accent text-white">
      <div className="relative mx-auto max-w-[1224px] px-6 xl:px-0 pt-[60px] pb-10 md:min-h-[351px]
                      flex flex-col gap-10 md:block">

        {/* Left column */}
        <div className="md:absolute md:left-0 md:top-[60px] md:w-[330px] xl:left-0">
          <a href="https://auhazart.vercel.app/" target="_blank" rel="noopener noreferrer"
            className="text-[26px] leading-[34px] font-semibold underline underline-offset-4">
            {footer.company}
          </a>
          <p className="mt-2 text-[14px] leading-[18px] uppercase max-w-[240px]" style={arial}>{contact.address}</p>
          <p className="mt-2 text-[14px] leading-[18px]" style={arial}>{contact.siret}</p>
          <p className="mt-2 text-[16px] leading-[22px]" style={arial}>{contact.registration}</p>
          <p className="mt-2 text-[16px] leading-[24px]">{contact.manager}</p>

          <ul className="mt-7 flex items-center gap-10">
            {SOCIALS.map(s => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <svg width="24" height="24" viewBox="0 0 24 24" className="fill-white" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-5 text-[14px] leading-[20px]">{footer.copyright}</p>
        </div>

        {/* Middle column */}
        <div className="md:absolute md:left-[38.2%] md:top-[80px]">
          <p className="text-[14px] font-semibold uppercase">Connect</p>
          <p className="mt-5 text-[16px] leading-[25px]">
            <a href="tel:+447737135135" className="underline underline-offset-2">+44 7737 135135</a>
          </p>
          <p className="text-[16px] leading-[25px]">
            <a href="tel:+33688078873" className="underline underline-offset-2">+33 6 88 07 88 73</a>
          </p>
          <p className="mt-3 text-[16px] leading-[25px]">
            <a href="mailto:manager@hystericalladies.net">manager@hystericalladies.net</a>
          </p>
        </div>

        {/* Credit, bottom right */}
        <p className="md:absolute md:right-0 md:bottom-[46px] text-[14px] md:text-right">
          {footer.devCredit.replace(/QuaiLabs$/, '')}
          <a href="https://quailabs.tech/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">QuaiLabs</a>
        </p>
      </div>
    </footer>
  )
}
