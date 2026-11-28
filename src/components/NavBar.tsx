'use client'
import Link from 'next/link'
import { useState } from 'react'
import type { Lang, NavLink } from '@/data/types'

interface Props {
  links: NavLink[]
  currentLang: Lang
  currentPath: string
}

function normalize(p: string) {
  return p.length > 1 ? p.replace(/\/$/, '') : p
}

export default function NavBar({ links, currentPath }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const active = normalize(currentPath)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-nav bg-black">
      <div className="mx-auto h-full max-w-[1224px] px-4 xl:pl-0 xl:pr-8 flex items-center justify-end">

        {/* Desktop nav — Montserrat 18px/400, white, active link underlined */}
        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <Link key={l.href} href={l.href}
              aria-current={active === normalize(l.href) ? 'page' : undefined}
              className="text-[18px] leading-[27px] font-normal text-white underline-offset-[6px]
                         hover:underline aria-[current=page]:underline">
              {l.label}
            </Link>
          ))}
        </nav>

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
              <Link key={l.href} href={l.href}
                onClick={() => setMenuOpen(false)}
                aria-current={active === normalize(l.href) ? 'page' : undefined}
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
