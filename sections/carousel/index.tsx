import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { Art, Block, exampleBanner, Heading, type Props } from '../../src/shared'

export default function Carousel({ id, settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [1, 2, 3, 4].map((index) => exampleBanner(-index))
  if (!banners.length) return null
  const perView = Number(settings.per_view) || 3

  return (
    <Block settings={settings} name="carousel" labelledBy={settings.title ? `${id}-title` : undefined}>
      <Heading settings={settings} id={`${id}-title`} />
      <ul className="rail" tabIndex={0} aria-label={settings.title || 'Imagens'} data-ratio={settings.ratio} style={{ '--per-view': perView, '--ratio': settings.ratio } as CSSProperties}>
        {banners.map((banner) => (
          <li key={banner.id}>
            <Art banner={banner} storeUrl={store.base_url} sizes={`(min-width: 900px) ${Math.round(100 / perView)}vw, 82vw`} className="rail-art" />
            {settings.captions && banner.name && <p className="caption">{banner.name}</p>}
          </li>
        ))}
      </ul>
    </Block>
  )
}
