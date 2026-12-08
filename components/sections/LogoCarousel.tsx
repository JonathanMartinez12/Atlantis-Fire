import type { CSSProperties } from 'react'
import Image from 'next/image'
import type { CompanyLogo } from '@/lib/data/companies'

interface LogoCarouselProps {
  logos: CompanyLogo[]
  /** Seconds for one full loop. Higher is slower. */
  duration?: number
  /** Show logos in grayscale until hovered. */
  grayscale?: boolean
  className?: string
}

/**
 * Infinite, seamless logo marquee.
 * Pure CSS: the track holds two identical copies and slides left by exactly one copy (-50%),
 * so the loop never jumps. Pauses on hover/focus and falls back to a static, wrapped row
 * when the visitor prefers reduced motion. Styles live in app/globals.css (.logo-marquee).
 */
export default function LogoCarousel({
  logos,
  duration = 35,
  grayscale = false,
  className = '',
}: LogoCarouselProps) {
  const renderSet = (copy: number) =>
    logos.map((logo) => {
      const img = (
        <Image
          src={logo.src}
          alt={copy === 0 ? logo.name : ''}
          width={logo.width}
          height={logo.height}
          className="logo-marquee__img"
        />
      )

      return (
        <li
          key={`${copy}-${logo.name}`}
          className="logo-marquee__item"
          style={{ '--logo-w': `${logo.width}px`, '--logo-h': `${logo.height}px` } as CSSProperties}
        >
          {logo.href ? (
            <a
              href={logo.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={logo.name}
              tabIndex={copy === 0 ? undefined : -1}
            >
              {img}
            </a>
          ) : (
            img
          )}
        </li>
      )
    })

  return (
    <div
      className={`logo-marquee ${grayscale ? 'logo-marquee--grayscale' : ''} ${className}`}
      style={{ '--marquee-duration': `${duration}s` } as CSSProperties}
    >
      <div className="logo-marquee__track">
        <ul className="logo-marquee__set" aria-label="Atlantis Fire companies">
          {renderSet(0)}
        </ul>
        <ul className="logo-marquee__set" aria-hidden="true">
          {renderSet(1)}
        </ul>
      </div>
    </div>
  )
}
