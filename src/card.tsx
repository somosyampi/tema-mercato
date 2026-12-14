import { Flags } from '@useyampi/store-components/flags'
import { quickBuySku } from '@useyampi/store-components/lib/cart'
import { brl } from '@useyampi/store-components/lib/format'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { QuickBuy } from '@useyampi/store-components/quick-buy'
import { Rating } from '@useyampi/store-components/rating'
import type { Values } from '@useyampi/storefront-core/theme'
import type { CSSProperties } from 'react'
import { EXAMPLE_IMAGE } from './shared'
import Image from './shims/image'
import Link from './shims/link'

export const CARD_LABELS = { add: 'Adicionar {name} à sacola' }

export type CardOptions = {
  quickBuy: boolean
  hover: string
  discount: string
  flags: boolean
  rating: boolean
  pix: boolean
  installments: boolean
  style: string
  align: string
  fit: string
}

export const cardOptions = (settings: Values): CardOptions => ({
  quickBuy: settings.quick_buy !== false,
  hover: String(settings.card_hover ?? 'swap'),
  discount: String(settings.card_discount ?? 'stamp'),
  flags: settings.card_flags !== false,
  rating: settings.card_rating !== false,
  pix: settings.card_pix !== false,
  installments: settings.card_installments === true,
  style: String(settings.card_style ?? 'plain'),
  align: String(settings.card_align ?? 'left'),
  fit: String(settings.card_fit ?? 'contain'),
})

// O `sizes` acompanha as colunas: sem ele, o navegador baixaria a foto na largura da tela inteira.
export const cardSizes = (columns = 4, mobile = 2) => `(min-width: 1100px) calc(min(100vw, 1320px) / ${columns}), (min-width: 700px) 32vw, ${mobile === 1 ? 92 : 48}vw`

export function ProductCard({ product, options, sizes, eager = false }: { product: CardProduct; options: CardOptions; sizes: string; eager?: boolean }) {
  const prices = product.prices.data
  const [first, second] = product.images.data
  const quick = options.quickBuy ? quickBuySku(product) : null
  const off = prices.has_promotion && prices.percent_discount >= 1 ? Math.round(prices.percent_discount) : 0
  const pix = options.pix && prices.pix && prices.pix.discount_percent > 0 && prices.pix.price < prices.price ? prices.pix.price : null
  const terms = options.installments ? prices.installments?.data?.text : undefined

  return (
    <li className="card">
      <Link href={`/produto/${product.slug}`} className="card-link">
        <span className="card-media">
          {first && <Image src={first.url} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />}
          {second && options.hover === 'swap' && <Image className="card-alt" src={second.url} alt="" fill sizes={sizes} />}
          {off > 0 && options.discount !== 'none' && <span className="card-off">−{off}%</span>}
          {options.flags && <Flags flags={product.flags?.data} />}
        </span>
        <span className="card-name">{product.name}</span>
      </Link>
      {options.rating && product.total_approved_reviews ? <Rating value={product.rating} count={product.total_approved_reviews} /> : null}
      <Price prices={prices} />
      {(pix || terms) && (
        <p className="card-terms">
          {pix && (
            <span className="card-pix">
              <strong>{brl(pix)}</strong> no Pix
            </span>
          )}
          {terms && <span>{terms}</span>}
        </p>
      )}
      {quick && <QuickBuy skuId={quick} name={product.name} labels={CARD_LABELS} />}
    </li>
  )
}

type ListProps = { products: CardProduct[]; options: CardOptions; columns?: number; mobile?: number; layout?: string; eager?: number; label?: string }

export function Products({ products, options, columns = 4, mobile = 2, layout = 'grid', eager = 0, label }: ListProps) {
  const sizes = cardSizes(columns, mobile)

  return (
    <ul
      className="products"
      aria-label={label}
      data-layout={layout}
      data-card={options.style}
      data-hover={options.hover}
      data-align={options.align}
      data-discount={options.discount}
      data-fit={options.fit}
      style={{ '--columns': columns, '--columns-tablet': Math.min(columns, 3), '--columns-mobile': mobile } as CSSProperties}
    >
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} options={options} sizes={sizes} eager={index < eager} />
      ))}
    </ul>
  )
}

export function ExampleProducts({ count = 4, options, columns = 4 }: { count?: number; options: CardOptions; columns?: number }) {
  return (
    <ul className="products" data-layout="grid" data-card={options.style} data-align={options.align} style={{ '--columns': columns } as CSSProperties}>
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="card">
          <span className="card-media">
            <img className="example" src={EXAMPLE_IMAGE} alt="" />
          </span>
          <span className="card-name">Produto da coleção</span>
          <p className="price">
            <span>R$ 49,90</span>
          </p>
        </li>
      ))}
    </ul>
  )
}
