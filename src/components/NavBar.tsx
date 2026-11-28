'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { LANG_MENU, NAV, PAGES, ROUTES, type Lang, type PageKey } from '@/i18n/site'
import { rememberLang } from './LangRedirect'

// Same flag set the original site loads (flag-icons 7.3.2).
const FLAG = (code: string) => `https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.3.2/flags/4x3/${code}.svg`

export default function NavBar({ lang, page }: { lang: Lang; page: PageKey }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const langRef = useRef<HTMLDivElement>(null)
  const current = LANG_MENU.find(l => l.lang === lang)!

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const links = PAGES.map(p => ({ key: p, href: ROUTES[lang][p], label: NAV[lang][p] }))

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-nav bg-black">
      <div className="mx-auto h-full max-w-[1224px] px-4 xl:pl-0 xl:pr-8 flex items-center justify-end">

        {/* Desktop nav — Montserrat 18px/400, white, active link underlined */}
        <nav aria-label="Navigation" className="hidden md:flex items-center gap-8 mr-8">
          {links.map(l => (
            <Link key={l.key} href={l.href}
              aria-current={l.key === page ? 'page' : undefined}
              className="text-[18px] leading-[27px] font-normal text-white underline-offset-[6px]
                         hover:underline aria-[current=page]:underline">
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Language switcher: current flag + caret, dropdown with the three languages (same page in each) */}
        <div ref={langRef} className="relative">
          <button type="button"
            aria-haspopup="true" aria-expanded={langOpen}
            aria-label={current.label}
            onClick={() => setLangOpen(o => !o)}
            className="flex items-center gap-3 py-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={FLAG(current.flag)} alt="" width={20} height={15} className="w-5 h-[15px] object-cover" />
            <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true" className={`fill-white transition-transform ${langOpen ? 'rotate-180' : ''}`}>
              <path d="M0 0h10L5 6z" />
            </svg>
          </button>
          {langOpen && (
            <ul className="absolute right-0 top-full mt-1 w-[180px] bg-black py-1 rounded-[5px] shadow-pop">
              {LANG_MENU.map(l => (
                <li key={l.lang}>
                  <Link href={ROUTES[l.lang][page]} hrefLang={l.hreflang}
                    onClick={() => rememberLang(l.lang)}
                    aria-current={l.lang === lang ? 'true' : undefined}
                    className="flex items-center gap-3 px-3 py-1 text-[18px] leading-[27px] text-white rounded-[5px]
                               hover:underline aria-[current=true]:underline underline-offset-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={FLAG(l.flag)} alt="" width={20} height={15} className="w-5 h-[15px] object-cover" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(o => !o)}
          className="md:hidden ml-6 flex flex-col gap-1.5 p-2 text-white">
          <span className={`block h-0.5 w-6 bg-current transition-transform ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-current transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-current transition-transform ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden absolute top-nav left-0 right-0 bg-black py-6 px-6">
          <nav aria-label="Navigation mobile" className="flex flex-col items-center gap-5">
            {links.map(l => (
              <Link key={l.key} href={l.href}
                onClick={() => setMenuOpen(false)}
                aria-current={l.key === page ? 'page' : undefined}
                className="text-[18px] text-white underline-offset-[6px] aria-[current=page]:underline">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
