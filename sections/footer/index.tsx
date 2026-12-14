import { Payments } from '@useyampi/store-components/payments'
import { whatsappUrl } from '@useyampi/store-components/topbar'
import type { CSSProperties } from 'react'
import type { Props } from '../../src/shared'

const NETWORKS: [string, string][] = [
  ['instagram', 'Instagram'],
  ['facebook', 'Facebook'],
  ['tiktok', 'TikTok'],
  ['youtube', 'YouTube'],
  ['pinterest', 'Pinterest'],
  ['twitter', 'X'],
]

const cnpj = (digits: string) => digits.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5')

export default function Footer({ settings, store, model }: Props) {
  const { company } = store
  const about = settings.about || store.description
  const whatsapp = settings.whatsapp && company.whatsapp?.number ? company.whatsapp : null
  const phone = settings.phone && company.phone?.number ? company.phone : null
  const email = settings.email ? company.email : null
  const address = settings.address ? company.address.full_address : null
  const profiles = NETWORKS.flatMap(([network, label]) => (settings[network] && company.social[`${network}_url`] ? [{ label, url: company.social[`${network}_url`] as string }] : []))
  const legal = [company.razao_social, company.cnpj && `CNPJ ${cnpj(company.cnpj)}`].filter(Boolean).join(' · ')

  return (
    <footer className="footer" data-style={model.settings.footer_style}>
      <div className="footer-grid">
        <div className="footer-brand">
          <a href="/" className="footer-logo">
            {store.name}
          </a>
          {about && <p>{about}</p>}
          {profiles.length > 0 && (
            <ul className="footer-social" aria-label="Redes sociais">
              {profiles.map((profile) => (
                <li key={profile.label}>
                  <a href={profile.url} target="_blank" rel="noopener">
                    {profile.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {store.categories.length > 0 && (
          <nav aria-label="Categorias no rodapé">
            <h2>Despensa</h2>
            <ul>
              {store.categories.map((category) => (
                <li key={category.id}>
                  <a href={`/${category.slug}`}>{category.name}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {store.pages.length > 0 && (
          <nav aria-label="Atendimento">
            <h2>Atendimento</h2>
            <ul>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <a href={`/atendimento/${page.slug}`}>{page.name}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {(whatsapp || phone || email || address) && (
          <div>
            <h2>Fale com a gente</h2>
            <ul>
              {whatsapp && (
                <li>
                  <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener nofollow">
                    WhatsApp {whatsapp.formated_number}
                  </a>
                </li>
              )}
              {phone && (
                <li>
                  <a href={`tel:+55${phone.number.replace(/\D/g, '')}`}>{phone.formated_number}</a>
                </li>
              )}
              {email && (
                <li>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              )}
              {address && <li>{address}</li>}
            </ul>
          </div>
        )}

        {settings.payments && store.payments.length > 0 && (
          <div>
            <h2>Pagamento</h2>
            <Payments payments={store.payments} />
          </div>
        )}
      </div>

      {settings.wordmark && (
        <p className="wordmark" aria-hidden="true" style={{ '--chars': [...store.name].length } as CSSProperties}>
          {store.name}
        </p>
      )}

      <p className="footer-legal">
        <span>
          © {new Date().getFullYear()} {store.name}
        </span>
        {legal && <span>{legal}</span>}
      </p>
    </footer>
  )
}
