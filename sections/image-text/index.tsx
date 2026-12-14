import type { ImageValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Actions, Blank, Block, Lede, Photo, Title, type Props } from '../../src/shared'

export default function ImageText({ id, settings, store, preview }: Props) {
  const image = settings.image as ImageValue | null
  const width = Number(settings.media_width) || 50

  return (
    <Block settings={settings} name="image-text" labelledBy={`${id}-title`}>
      <div className="split" data-side={settings.media_side} data-media={image || preview ? undefined : 'none'} style={{ '--media': `${width}%` } as CSSProperties}>
        {image ? (
          <Photo image={image} sizes={`(min-width: 900px) ${width}vw, 100vw`} className={`photo shape-${settings.shape}`} />
        ) : (
          preview && <Blank icon="pot" className={`photo shape-${settings.shape}`} />
        )}
        <div className="split-copy">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          <Title text={settings.title} id={`${id}-title`} />
          <Lede text={settings.text} />
          <Actions settings={settings} storeUrl={store.base_url} prefixes={['cta']} />
        </div>
      </div>
    </Block>
  )
}
