import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { Actions, Art, Block, exampleBanner, Hint, Lede, Stamp, Title, type Props } from '../../src/shared'

function Slides({ id, banners, storeUrl, sizes }: { id: string; banners: Banner[]; storeUrl: string; sizes: string }) {
  if (banners.length === 1) return <Art banner={banners[0]} storeUrl={storeUrl} sizes={sizes} priority className="hero-art" />

  return (
    // ponytail: sem troca automática, que pede JavaScript; cada marcador é um link para o banner dele.
    <div className="slider" style={{ '--slides': banners.length } as CSSProperties}>
      <div className="slides" role="region" aria-label="Destaques" tabIndex={0}>
        {banners.map((banner, index) => (
          <div key={banner.id} id={`${id}-banner-${index + 1}`}>
            <Art banner={banner} storeUrl={storeUrl} sizes={sizes} priority={index === 0} className="hero-art" />
          </div>
        ))}
      </div>
      <nav className="dots" aria-label="Banners">
        {banners.map((banner, index) => (
          <a key={banner.id} href={`#${id}-banner-${index + 1}`} aria-label={`Ir para o banner ${index + 1} de ${banners.length}`} />
        ))}
      </nav>
    </div>
  )
}

export default function Hero({ id, settings, store, preview }: Props) {
  const chosen: Banner[] = settings.banners
  const banners = chosen.length || !preview || settings.layout !== 'image' ? chosen : [exampleBanner(-1)]
  const layout = banners.length ? settings.layout : 'text'
  if (layout === 'text' && settings.layout === 'image') return null
  const sizes = layout === 'split' ? '(min-width: 900px) 50vw, 100vw' : '100vw'
  const stamp = settings.stamp ? <Stamp id={`${id}-selo`} text={settings.stamp} icon="heart" spin className="stamp hero-stamp" /> : null

  return (
    <Block settings={layout === 'text' || layout === 'split' ? settings : { ...settings, tone: 'none' }} name="hero" bleed={layout !== 'text' && layout !== 'split'} labelledBy={`${id}-title`}>
      <div className="hero-inner" data-layout={layout} data-side={settings.media_side} data-height={settings.height} data-align={settings.align} style={{ '--overlay': (settings.overlay ?? 35) / 100 } as CSSProperties}>
        {layout !== 'image' && (
          <div className="hero-copy">
            {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
            <Title text={settings.title} id={`${id}-title`} />
            <Lede text={settings.text} />
            <Actions settings={settings} storeUrl={store.base_url} />
          </div>
        )}
        {banners.length > 0 && (
          <div className="hero-media">
            <Slides id={id} banners={banners} storeUrl={store.base_url} sizes={sizes} />
          </div>
        )}
        {layout === 'text' && settings.plate ? (
          <span className="hero-plate">{stamp}</span>
        ) : (
          layout !== 'image' && stamp
        )}
      </div>
      {preview && !chosen.length && layout === 'text' && <Hint>Escolha banners para mostrar fotos junto do texto.</Hint>}
    </Block>
  )
}
