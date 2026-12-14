import type { CardProduct } from '@useyampi/store-components/lib/types'
import type { CollectionValue } from '@useyampi/storefront-core/model'
import { Price } from '@useyampi/store-components/price'
import { cardOptions, ExampleProducts, ProductCard, Products } from '../../src/card'
import { Actions, Block, EXAMPLE_IMAGE, Heading, Hint, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

function Menu({ products }: { products: CardProduct[] }) {
  return (
    <ul className="menu-card">
      {products.map((product) => (
        <li key={product.id}>
          <Link href={`/produto/${product.slug}`} className="menu-link">
            <span className="menu-thumb">{product.images.data[0] && <Image src={product.images.data[0].url} alt="" fill sizes="72px" />}</span>
            <span className="menu-name">{product.name}</span>
          </Link>
          <span className="menu-dots" aria-hidden="true" />
          <Price prices={product.prices.data} />
        </li>
      ))}
    </ul>
  )
}

export default function Featured({ id, settings, store, model, preview }: Props) {
  const chosen = settings.products as CardProduct[]
  const products = chosen.length ? chosen : ((settings.collection as CollectionValue | null)?.products ?? []).slice(0, 8)
  const options = cardOptions(model.settings)
  const columns = Number(settings.columns) || 4

  if (!products.length)
    return (
      preview && (
        <Block settings={settings} name="featured">
          <Heading settings={settings} />
          {settings.layout === 'menu' ? (
            <ul className="menu-card">
              {[1, 2, 3, 4].map((index) => (
                <li key={index}>
                  <span className="menu-link">
                    <span className="menu-thumb">
                      <img className="example" src={EXAMPLE_IMAGE} alt="" />
                    </span>
                    <span className="menu-name">Produto em destaque</span>
                  </span>
                  <span className="menu-dots" aria-hidden="true" />
                  <p className="price">
                    <span>R$ 49,90</span>
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <ExampleProducts options={options} columns={columns} count={columns} />
          )}
          <Hint>Escolha os produtos que entram no destaque.</Hint>
        </Block>
      )
    )

  const [first, ...others] = products
  const rest = others.slice(0, others.length >= 4 ? 4 : 2)
  const more = others.slice(rest.length)

  return (
    <Block settings={settings} name="featured" labelledBy={`${id}-title`}>
      <Heading settings={settings} id={`${id}-title`} />
      {settings.layout === 'menu' ? (
        <Menu products={products} />
      ) : settings.layout === 'spotlight' && rest.length > 0 ? (
        <div className="spotlight">
          <ul className="products" data-layout="grid" data-card={options.style} data-hover={options.hover} data-align={options.align} data-discount={options.discount} data-fit={options.fit}>
            <ProductCard product={first} options={options} sizes="(min-width: 900px) 45vw, 92vw" />
          </ul>
          <Products products={rest} options={options} columns={2} />
        </div>
      ) : (
        <Products products={products} options={options} columns={columns} />
      )}
      {settings.layout === 'spotlight' && more.length > 0 && <Products products={more} options={options} columns={columns} />}
      <Actions settings={settings} storeUrl={store.base_url} prefixes={['cta']} />
    </Block>
  )
}
