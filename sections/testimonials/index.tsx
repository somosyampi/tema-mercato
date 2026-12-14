import { Rating } from '@useyampi/store-components/rating'
import type { ReviewValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Block, Heading, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

const EXAMPLES: ReviewValue[] = [1, 2, 3].map((id) => ({
  id: -id,
  rating: 5,
  name: 'Nome do cliente',
  message: 'O depoimento de quem comprou aparece aqui, com a nota que deu ao produto.',
  created_at: { date: '' },
  product: null,
}))

export default function Testimonials({ id, settings, preview }: Props) {
  const reviews: ReviewValue[] = settings.reviews.length || !preview ? settings.reviews : EXAMPLES
  if (!reviews.length) return null
  const scroll = settings.layout === 'scroll'

  return (
    <Block settings={settings} name="testimonials" labelledBy={settings.title ? `${id}-title` : undefined}>
      <Heading settings={settings} id={`${id}-title`} />
      <ul className={scroll ? 'quotes rail' : 'quotes'} tabIndex={scroll ? 0 : undefined} aria-label={scroll ? 'Depoimentos' : undefined} style={{ '--per-view': Number(settings.visible) || 3 } as CSSProperties}>
        {reviews.map((review) => (
          <li key={review.id} className="quote">
            <Rating value={review.rating} />
            <blockquote>{review.message}</blockquote>
            <p className="byline">
              <strong>{review.name}</strong>
              {review.product && <Link href={`/produto/${review.product.slug}`}>{review.product.name}</Link>}
            </p>
          </li>
        ))}
      </ul>
    </Block>
  )
}
