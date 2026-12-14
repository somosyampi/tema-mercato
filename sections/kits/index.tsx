import { toRoute } from '@useyampi/store-components/lib/routes'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import type { ImageValue } from '@useyampi/storefront-core/model'
import { Blank, Block, Heading, Icon, lines, Photo, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Kits({ id, settings, store }: Props) {
  const kits = (settings.items as Settings[]).flatMap((item) => {
    const product = item.product as CardProduct | null
    const name = (item.name as string) || product?.name
    if (!name) return []
    const photo = product?.images.data[0]
    const image = (item.image as ImageValue | null) ?? (photo ? { url: photo.url, alt: '' } : null)
    const link = product ? `/produto/${product.slug}` : item.link ? toRoute(item.link, store.base_url) : null
    return [{ name, image, link, product, tag: item.tag as string, contents: lines(item.contents) }]
  })
  if (!kits.length) return null

  return (
    <Block settings={settings} name="kits" labelledBy={settings.title ? `${id}-title` : undefined}>
      <Heading settings={settings} id={`${id}-title`} />
      <ul className="kit-list" data-layout={settings.layout} data-count={kits.length}>
        {kits.map((kit, index) => (
          <li key={index} className="kit-card">
            <div className="kit-media">
              {kit.image ? <Photo image={kit.image} sizes="(min-width: 900px) 30vw, 92vw" /> : <Blank icon={index % 2 ? 'gift' : 'basket'} />}
              {kit.tag && <span className="ribbon">{kit.tag}</span>}
            </div>
            <div className="kit-body">
              <h3>{kit.name}</h3>
              {kit.contents.length > 0 && (
                <>
                  <p className="kit-label">Vem no kit</p>
                  <ul className="kit-items">
                    {kit.contents.map((line, index) => (
                      <li key={index}>
                        <Icon name="leaf" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {(kit.product || kit.link) && (
                <div className="kit-foot">
                  {kit.product && <Price prices={kit.product.prices.data} />}
                  {kit.link && (
                    <Link href={kit.link} className="button button-small">
                      {settings.button || 'Ver o kit'}
                      <span className="sr-only">: {kit.name}</span>
                    </Link>
                  )}
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Block>
  )
}
