import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import type { CollectionValue, ImageValue } from '@useyampi/storefront-core/model'
import { Actions, Block, Icon, Lede, Photo, Title, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export default function Seasonal({ id, settings, store }: Props) {
  const image = settings.image as ImageValue | null
  const chosen = settings.products as CardProduct[]
  const products = chosen.length ? chosen : ((settings.collection as CollectionValue | null)?.products ?? []).slice(0, 4)

  return (
    <Block settings={settings} name="seasonal" labelledBy={`${id}-title`}>
      <div className="split" data-side={settings.media_side}>
        <div className="seasonal-media" data-photo={image ? '' : undefined}>
          {image ? <Photo image={image} sizes="(min-width: 900px) 45vw, 100vw" /> : <span className="season-word" aria-hidden="true">{settings.season}</span>}
          {settings.season && image && <span className="season-tag">{settings.season}</span>}
        </div>
        <div className="split-copy">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          <Title text={settings.title} id={`${id}-title`} />
          <Lede text={settings.text} />
          {settings.until && (
            <p className="until">
              <Icon name="clock" />
              {settings.until}
            </p>
          )}
          {products.length > 0 && (
            <ul className="picks">
              {products.map((product) => (
                <li key={product.id}>
                  <Link href={`/produto/${product.slug}`}>
                    <span className="pick-media">{product.images.data[0] && <Image src={product.images.data[0].url} alt="" fill sizes="64px" />}</span>
                    <span className="pick-name">{product.name}</span>
                  </Link>
                  <Price prices={product.prices.data} />
                </li>
              ))}
            </ul>
          )}
          <Actions settings={settings} storeUrl={store.base_url} prefixes={['cta']} />
        </div>
      </div>
    </Block>
  )
}
