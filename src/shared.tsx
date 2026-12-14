import type { Banner } from '@useyampi/store-components/lib/home'
import { toRoute } from '@useyampi/store-components/lib/routes'
import { RichText } from '@useyampi/store-components/rich-text'
import type { ImageValue } from '@useyampi/storefront-core/model'
import type { SectionProps } from '@useyampi/storefront-core/sections'
import type { CSSProperties, ReactNode } from 'react'
import { ICONS } from './icons'
import Image, { getImageProps } from './shims/image'
import Link from './shims/link'

export type Settings = Record<string, any>
export type Props = SectionProps<Settings>

export const EXAMPLE_IMAGE = '/_yampi/tema/placeholder.svg'
export const exampleBanner = (id: number): Banner => ({ id, name: '', link: null, image_url: EXAMPLE_IMAGE, mobile_image_url: null, dimensions: null })

export function Hint({ children }: { children: ReactNode }) {
  return <p className="hint">{children}</p>
}

export const lines = (text: string | null | undefined) => (text ?? '').split('\n').map((line) => line.trim()).filter(Boolean)

export function Icon({ name, className = 'icon' }: { name: string; className?: string }) {
  const paths = ICONS[name]
  if (!paths) return null

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

export function Block({ settings, name, bleed, labelledBy, children, style }: { settings: Settings; name: string; bleed?: boolean; labelledBy?: string; children: ReactNode; style?: CSSProperties }) {
  const tone = settings.tone && settings.tone !== 'none' ? (settings.tone as string) : undefined
  const custom = tone === 'custom' ? { '--custom-bg': settings.background ?? undefined, '--custom-text': settings.text_color ?? undefined } : undefined

  return (
    <section
      className={`block ${name}`}
      data-tone={tone}
      data-panel={tone ? settings.panel : undefined}
      data-pad={settings.padding ?? 'medium'}
      aria-labelledby={labelledBy}
      style={{ ...custom, ...style } as CSSProperties}
    >
      {bleed ? children : <div className="wrap">{children}</div>}
    </section>
  )
}

export function Title({ text, id, as: Tag = 'h2' }: { text: string | null | undefined; id?: string; as?: 'h1' | 'h2' | 'h3' }) {
  const found = lines(text)
  if (!found.length) return null

  return (
    <Tag id={id}>
      {found.map((line, index) => (
        <span key={index}>{line}</span>
      ))}
    </Tag>
  )
}

export function Lede({ text }: { text: unknown }) {
  if (typeof text === 'string') return text.trim() ? <p className="lede">{text}</p> : null
  return Array.isArray(text) && text.length ? <RichText value={text} /> : null
}

export function Heading({ settings, id, aside, title = settings.title }: { settings: Settings; id?: string; aside?: ReactNode; title?: string | null }) {
  if (!settings.eyebrow && !lines(title).length && !settings.text?.length && !aside) return null

  return (
    <header className="heading" data-align={settings.align}>
      <div>
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        <Title text={title} id={id} />
        <Lede text={settings.text} />
      </div>
      {aside}
    </header>
  )
}

export function Actions({ settings, storeUrl, prefixes = ['cta', 'cta2'] }: { settings: Settings; storeUrl: string; prefixes?: string[] }) {
  const buttons = prefixes.flatMap((prefix, index) =>
    settings[`${prefix}_label`] ? [{ label: settings[`${prefix}_label`] as string, link: (settings[`${prefix}_link`] as string | null) || '/', className: index ? 'button button-2' : 'button' }] : [],
  )
  if (!buttons.length) return null

  return (
    <p className="actions">
      {buttons.map((button) => (
        <Link key={button.label} href={toRoute(button.link, storeUrl)} className={button.className}>
          {button.label}
        </Link>
      ))}
    </p>
  )
}

export function Stamp({ id, text, icon, spin, decorative, className = 'stamp' }: { id: string; text: string; icon?: string; spin?: boolean; decorative?: boolean; className?: string }) {
  const ring = text.trim().endsWith('•') ? `${text.trim()} ` : `${text.trim()} • `
  const repeat = Math.max(1, Math.round(34 / ring.length))
  const size = Math.min(9.5, 238 / (ring.length * repeat * 0.68))

  return (
    <span className={className} data-spin={spin || undefined} aria-hidden={decorative || undefined}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path id={id} d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" fill="none" />
        <text style={{ fontSize: `${size.toFixed(2)}px` }}>
          <textPath href={`#${id}`} textLength="238" lengthAdjust="spacing">
            {ring.repeat(repeat)}
          </textPath>
        </text>
      </svg>
      {icon && <Icon name={icon} className="stamp-icon" />}
      <span className="sr-only">{text}</span>
    </span>
  )
}

const PORTRAIT = { width: 800, height: 1000 }
const WIDE = { width: 1440, height: 640 }

const size = (banner: Banner, art: 'desktop' | 'mobile' = 'desktop', fallback = PORTRAIT) => ({
  width: Math.round(Number(banner.dimensions?.[art].width)) || fallback.width,
  height: Math.round(Number(banner.dimensions?.[art].height)) || fallback.height,
})

export function Art({ banner, storeUrl, sizes, priority = false, className }: { banner: Banner; storeUrl: string; sizes: string; priority?: boolean; className?: string }) {
  const common = { alt: banner.name, sizes, loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined } as const
  const desktop = getImageProps({ ...common, src: banner.image_url, ...size(banner, 'desktop', WIDE) }).props
  const mobile = banner.mobile_image_url && getImageProps({ ...common, src: banner.mobile_image_url, ...size(banner, 'mobile') }).props

  const picture = (
    <picture className={className}>
      {mobile && <source media="(max-width: 699px)" srcSet={mobile.srcSet ?? mobile.src} sizes={sizes} width={mobile.width} height={mobile.height} />}
      <img {...desktop} />
    </picture>
  )

  return banner.link ? (
    <Link href={toRoute(banner.link, storeUrl)} className="art-link">
      {picture}
    </Link>
  ) : (
    picture
  )
}

export function Photo({ image, sizes, className = 'photo', priority }: { image: ImageValue; sizes: string; className?: string; priority?: boolean }) {
  return (
    <span className={className}>
      <Image src={image.url} alt={image.alt ?? ''} fill sizes={sizes} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
    </span>
  )
}

export function Blank({ icon, className = 'photo' }: { icon: string; className?: string }) {
  return (
    <span className={`${className} blank`}>
      <Icon name={icon} className="blank-icon" />
    </span>
  )
}
