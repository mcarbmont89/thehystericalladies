/* eslint-disable @next/next/no-img-element */
import type { CSSProperties, ReactNode } from 'react'

/*
 * Layout primitives for reproducing hystericalladies.net pixel positions.
 *
 * Every measurement was taken on the original at a 1234px-wide layout whose
 * 1224px content grid starts at x=5. On md+ screens each element is placed
 * absolutely: `top` in px from the section's top edge, `left`/`width` as a
 * percentage of the 1224px grid so the layout scales with the window.
 * Below md, the same elements stack in reading order.
 */

const GRID = 1224
const OFFSET = 5
const pct = (n: number) => `${(n / GRID) * 100}%`

type Vars = CSSProperties & Record<`--${string}`, string>

interface SectionProps {
  /** Desktop height in px, as measured on the original. */
  h: number
  className?: string
  /** Optional full-bleed background image (object-cover). */
  bg?: string
  /** Fixed (parallax-like) background, as the original does on some sections. */
  fixedBg?: boolean
  /** Dark layer over the background: [hex colour, opacity]. */
  overlay?: [string, number]
  /** First section of a page: leave room for the fixed header on mobile. */
  first?: boolean
  label?: string
  children: ReactNode
}

export function Section({ h, className = '', bg, fixedBg, overlay, first, label, children }: SectionProps) {
  const style: Vars = { '--h': `${h}px` }
  if (bg && fixedBg) {
    style.backgroundImage = `url(${bg})`
  }
  return (
    <section aria-label={label}
      className={`relative overflow-hidden md:h-[var(--h)] ${fixedBg ? 'bg-cover bg-center md:bg-fixed' : ''} ${className}`}
      style={style}>
      {bg && !fixedBg && (
        <img src={bg} alt="" loading={first ? 'eager' : 'lazy'}
          className="absolute inset-0 w-full h-full object-cover object-center" />
      )}
      {overlay && (
        <div aria-hidden="true" className="absolute inset-0" style={{ backgroundColor: overlay[0], opacity: overlay[1] }} />
      )}
      <div className={`relative mx-auto max-w-[1224px] h-full px-5 md:px-0 ${first ? 'pt-[135px]' : 'pt-12'} pb-12 md:p-0
                       flex flex-col gap-6 md:block`}>
        {children}
      </div>
    </section>
  )
}

interface PosProps {
  /** Left edge in px on the original page (1234px layout). */
  x: number
  /** Top in px from the section's top edge. */
  y: number
  /** Width in px on the original page. */
  w: number
  className?: string
  children: ReactNode
}

/** Absolutely positioned on md+, in normal flow below md. */
export function Pos({ x, y, w, className = '', children }: PosProps) {
  const style: Vars = { '--l': pct(x - OFFSET), '--w': pct(w), '--t': `${y}px` }
  return (
    <div className={`w-full md:absolute md:left-[var(--l)] md:w-[var(--w)] md:top-[var(--t)] ${className}`} style={style}>
      {children}
    </div>
  )
}

/** Centered horizontally on md+ at a measured top. */
export function Center({ y, className = '', children }: { y: number; className?: string; children: ReactNode }) {
  const style: Vars = { '--t': `${y}px` }
  return (
    <div className={`w-full text-center md:absolute md:left-0 md:right-0 md:top-[var(--t)] ${className}`} style={style}>
      {children}
    </div>
  )
}

/** Image box with the measured aspect ratio, cropped like the original (object-cover). */
export function Photo({ x, y, w, h, src, alt = '', className = '' }: { x: number; y: number; w: number; h: number; src: string; alt?: string; className?: string }) {
  return (
    <Pos x={x} y={y} w={w} className={className}>
      <img src={src} alt={alt} loading="lazy" className="block w-full h-auto object-cover" style={{ aspectRatio: `${w} / ${h}` }} />
    </Pos>
  )
}

/** YouTube / third-party embed with the measured box. */
export function Embed({ x, y, w, h, src, title }: { x: number; y: number; w: number; h: number; src: string; title: string }) {
  return (
    <Pos x={x} y={y} w={w}>
      <iframe src={src} title={title} loading="lazy" allowFullScreen
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        className="block w-full h-auto border-0" style={{ aspectRatio: `${w} / ${h}` }} />
    </Pos>
  )
}

/**
 * Paragraphs of one original text box, each at its measured offset (px) from the box top.
 * Keeps long review columns aligned with the logos beside them on md+; stacks normally below md.
 */
export function Stack({ items, className = '' }: { items: [y: number, node: ReactNode][]; className?: string }) {
  return (
    <div className={`flex flex-col gap-5 md:block md:relative ${className}`}>
      {items.map(([y, node], i) => {
        const style: Vars = { '--y': `${y}px` }
        return (
          <div key={i} className="md:absolute md:left-0 md:right-0 md:top-[var(--y)]" style={style}>{node}</div>
        )
      })}
    </div>
  )
}

export function PageTitle({ children, underline = false }: { children: ReactNode; underline?: boolean }) {
  return (
    <h1 className={`text-[34px] md:text-[48px] leading-[1.3] font-semibold text-white
                    ${underline ? 'underline underline-offset-[6px] decoration-2' : ''}`}>
      {children}
    </h1>
  )
}
