import { toRoute } from '@useyampi/store-components/lib/routes'
import type { Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import type { Props } from '../../src/shared'
import Link from '../../src/shims/link'

function payment({ payment_methods }: Store) {
  const pix = payment_methods.find((method) => method.type === 'pix')?.discount_percent
  const installments = payment_methods.find((method) => method.type === 'credit_card')?.installments?.interest_free

  return [pix ? `${pix}% off no Pix` : null, installments && installments > 1 ? `Até ${installments}x sem juros` : null].filter(Boolean).join(' · ')
}

export default function Announcement({ settings, store, model }: Props) {
  const texts = [settings.text || payment(store), settings.text_2].filter(Boolean) as string[]
  if (!texts.length || (settings.only_home && model.page !== 'home')) return null
  const colors = { '--notice-bg': settings.background ?? undefined, '--notice-text': settings.color ?? undefined } as CSSProperties

  return (
    <div className="notice" style={colors} data-count={texts.length}>
      {texts.map((text, index) => (
        <p key={index}>{settings.link ? <Link href={toRoute(settings.link, store.base_url)}>{text}</Link> : text}</p>
      ))}
    </div>
  )
}
