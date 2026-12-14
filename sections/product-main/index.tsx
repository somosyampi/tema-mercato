import { Accordion } from '@useyampi/store-components/accordion'
import { Crumbs } from '@useyampi/store-components/crumbs'
import { JsonLd } from '@useyampi/store-components/json-ld'
import { KitOffer } from '@useyampi/store-components/kit'
import { plain } from '@useyampi/store-components/lib/format'
import { productSchema } from '@useyampi/store-components/lib/schema'
import { ProductView } from '@useyampi/store-components/product-view'
import { Prose } from '@useyampi/store-components/prose'
import { Specs } from '@useyampi/store-components/specs'
import { SpendTiers } from '@useyampi/store-components/spend-tiers'
import { Video } from '@useyampi/store-components/video'
import { Fragment, type ReactNode } from 'react'
import { Icon, type Props, type Settings } from '../../src/shared'

export const PHOTO_SIZES = '(min-width: 1000px) 46vw, 100vw'
export const THUMB = { width: 72, height: 72 }
export const TILE = { width: 200, height: 200 }
const LABELS = { add: 'Adicionar à sacola', choose: 'Escolha: {name}', allInstallments: 'Ver todas as parcelas' }
export const KIT_LABELS = { add: 'Adicionar o kit à sacola' }

const cashbackText = (text: string) => text.replaceAll('{percentual}', '{percent}%').replaceAll('{valor}', '{value}').replaceAll('{minimo}', '{min}')

export default function ProductMain({ settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model
  const promises = (settings.promises as Settings[]).filter((item) => item.text)
  const panels = [
    product.description && { id: 'descricao', title: 'Descrição', open: settings.description_open === true, body: <Prose html={product.description} /> },
    settings.show_specifications && product.specifications && { id: 'detalhes', title: 'Detalhes', open: false, body: <Specs html={product.specifications} /> },
    settings.show_shipping && {
      id: 'entrega',
      title: 'Entrega e trocas',
      open: false,
      body: (
        <div className="prose">
          <p>O frete e o prazo de entrega são calculados no checkout, a partir do seu CEP.</p>
          {store.pages.length > 0 && (
            <ul>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <a href={`/atendimento/${page.slug}`}>{page.name}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      ),
    },
  ].filter(Boolean) as { id: string; title: string; open: boolean; body: ReactNode }[]

  return (
    <div className="product-page" data-gallery={model.settings.product_gallery} data-fit={model.settings.product_photo} data-panel={settings.panel} data-tiers={settings.tiers_style} data-kits={settings.kits_style}>
      <JsonLd
        data={productSchema({
          id: product.id,
          name: product.name,
          url: `${siteUrl}/${product.slug}/p`,
          images: product.images,
          description: plain(product.description ?? '').slice(0, 5000) || undefined,
          brand: product.brand,
          category: product.trail.map((category) => category.name).join(' > ') || undefined,
          variations: product.variations,
          skus: product.skus,
          prices: product.prices,
          ratings: product.rated?.ratings,
          reviews: product.rated?.reviews,
        })}
      />
      {settings.show_breadcrumbs && <Crumbs trail={product.trail} current={product.name} siteUrl={siteUrl} />}

      <ProductView
        name={product.name}
        brand={settings.show_brand ? product.brand : undefined}
        images={product.images}
        prices={settings.show_installments ? product.prices : { ...product.prices, installments: undefined }}
        variations={product.variations}
        skus={product.skus}
        tiers={settings.show_tiers ? product.tiers : []}
        flags={product.flags}
        ratings={settings.show_ratings ? product.rated?.ratings : undefined}
        warranty={settings.show_warranty ? product.warranty : undefined}
        installments={settings.show_installments ? product.installments : undefined}
        cashbacks={settings.show_cashback ? store.cashbacks : []}
        cashbackFormat={settings.cashback_format}
        cashbackThreshold={settings.cashback_threshold}
        cashbackFrom={settings.cashback_from}
        lowStock={settings.low_stock}
        groups={product.groups}
        sizes={PHOTO_SIZES}
        thumb={model.settings.product_gallery === 'grid' ? TILE : THUMB}
        labels={{
          ...LABELS,
          add: settings.add_label || LABELS.add,
          ...(settings.tiers_title && { tiers: settings.tiers_title }),
          ...(settings.cashback_text && { cashback: cashbackText(settings.cashback_text) }),
          ...(settings.cashback_from_text && { cashbackFrom: cashbackText(settings.cashback_from_text) }),
        }}
      >
        {promises.length > 0 && (
          <ul className="promises">
            {promises.map((item, index) => (
              <li key={index}>
                <Icon name={item.icon} />
                {item.text}
              </li>
            ))}
          </ul>
        )}
        {settings.show_spend && product.spend && (
          <SpendTiers tiers={product.spend} labels={{ ...(settings.spend_title && { title: settings.spend_title }), note: settings.spend_note }} />
        )}
        {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={settings.kits_title ? { ...KIT_LABELS, eyebrow: settings.kits_title } : KIT_LABELS} />)}
        {settings.show_video && product.video && <Video url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} />}
        {settings.info_layout !== 'panels' ? (
          panels.length > 0 && (
            <div className="product-sheet">
              {panels.map((panel) => (
                <section key={panel.id} aria-labelledby={`ficha-${panel.id}`}>
                  <h2 id={`ficha-${panel.id}`} className="eyebrow">
                    {panel.title}
                  </h2>
                  {panel.body}
                </section>
              ))}
            </div>
          )
        ) : model.settings.product_info === 'tabs' && panels.length > 1 ? (
          <div className="tabs">
            {panels.map((panel, index) => (
              <Fragment key={panel.id}>
                <input type="radio" name="informacoes" id={`aba-${panel.id}`} defaultChecked={index === 0} />
                <label htmlFor={`aba-${panel.id}`}>{panel.title}</label>
              </Fragment>
            ))}
            {panels.map((panel) => (
              <section key={panel.id} aria-label={panel.title}>
                {panel.body}
              </section>
            ))}
          </div>
        ) : (
          panels.map((panel) => (
            <Accordion key={panel.id} title={panel.title} open={panel.open}>
              {panel.body}
            </Accordion>
          ))
        )}
      </ProductView>
    </div>
  )
}
