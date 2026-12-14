import { toRoute } from '@useyampi/store-components/lib/routes'
import { whatsappUrl } from '@useyampi/store-components/topbar'
import type { Props } from '../../src/shared'
import Link from '../../src/shims/link'

export default function TopBar({ settings, store }: Props) {
  const whatsapp = settings.whatsapp && store.company.whatsapp?.number ? store.company.whatsapp : null
  const phone = settings.phone && store.company.phone?.number ? store.company.phone : null
  if (!whatsapp && !phone && !settings.hours && !settings.tracking) return null

  return (
    <div className="topbar">
      <p>
        {settings.hours && <span>{settings.hours}</span>}
        {whatsapp && (
          <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener nofollow">
            WhatsApp {whatsapp.formated_number}
          </a>
        )}
        {phone && <a href={`tel:+55${phone.number.replace(/\D/g, '')}`}>{phone.formated_number}</a>}
      </p>
      {settings.tracking && (
        <Link href={toRoute(settings.tracking, store.base_url)} rel="nofollow">
          Rastreie seu pedido
        </Link>
      )}
    </div>
  )
}
