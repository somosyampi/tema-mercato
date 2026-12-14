import type { ImageValue } from '@useyampi/storefront-core/model'
import { Actions, Block, Icon, Lede, Photo, Title, type Props, type Settings } from '../../src/shared'

export default function Origin({ id, settings, store }: Props) {
  const image = settings.image as ImageValue | null
  const facts = (settings.facts as Settings[]).filter((fact) => fact.label && fact.value)

  return (
    <Block settings={settings} name="origin" labelledBy={`${id}-title`}>
      <div className="split" data-side={settings.media_side}>
        <div className="origin-media" data-photo={image ? '' : undefined}>
          {image && <Photo image={image} sizes="(min-width: 900px) 45vw, 100vw" className="photo shape-arch" />}
          {facts.length > 0 && (
            <div className="label-card">
              <p className="label-card-title">
                <Icon name="pin" />
                Ficha do produtor
              </p>
              <dl>
                {facts.map((fact, index) => (
                  <div key={index}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
        <div className="split-copy">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          <Title text={settings.title} id={`${id}-title`} />
          {settings.quote && (
            <figure className="pull">
              <blockquote>
                <p>{settings.quote}</p>
              </blockquote>
              {settings.author && <figcaption>{settings.author}</figcaption>}
            </figure>
          )}
          <Lede text={settings.text} />
          <Actions settings={settings} storeUrl={store.base_url} prefixes={['cta']} />
        </div>
      </div>
    </Block>
  )
}
