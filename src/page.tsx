import { CartProvider } from '@useyampi/store-components/cart'
import { CookieNotice } from '@useyampi/store-components/cookie-notice'
import type { Model, SectionModel } from '@useyampi/storefront-core/model'
import { sections as registry } from '@useyampi/storefront-core/sections'
import type { GroupKind, Values } from '@useyampi/storefront-core/theme'

const CART_LABELS = { title: 'Sua sacola', close: 'Fechar sacola', empty: 'Sua sacola está vazia.', failed: 'Não foi possível atualizar a sacola. Tente novamente.' }

const cartOptions = (settings: Values) => ({
  variant: settings.cart_layout as string,
  savings: { items: settings.cart_item_savings === true, total: settings.cart_savings === true },
  empty: {
    text: settings.cart_empty_text as never,
    action: settings.cart_empty_button ? { label: settings.cart_empty_button as string, href: (settings.cart_empty_link as string | null) || '/' } : undefined,
  },
})

function Sections({ model, sections = model.sections, group }: { model: Model; sections?: SectionModel[]; group?: GroupKind }) {
  return sections.map((section) => {
    const Own = registry[section.type]

    return (
      // @ts-expect-error
      <yampi-section key={section.id} data-id={section.id} data-type={section.type} data-group={group}>
        {Own && <Own id={section.id} settings={section.settings} store={model.store} model={model} preview={model.preview === true} />}
      </yampi-section>
    )
  })
}

export function PageSections({ model }: { model: Model }) {
  return (
    <CartProvider checkout={model.store.checkout} labels={CART_LABELS} {...cartOptions(model.settings)}>
      <Sections model={model} />
    </CartProvider>
  )
}

function Content({ model }: { model: Model }) {
  if (model.page === 'not-found')
    return (
      <div className="not-found">
        <p className="eyebrow">Erro 404</p>
        <h1>Essa prateleira está vazia</h1>
        <p>O endereço pode ter mudado ou o produto saiu de linha.</p>
        <a href="/" className="button">
          Voltar para a loja
        </a>
      </div>
    )

  return (
    <>
      {model.page === 'home' && <h1 className="sr-only">{model.store.name}</h1>}
      <Sections model={model} />
    </>
  )
}

export function Page({ model }: { model: Model }) {
  const { store } = model

  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <CartProvider checkout={store.checkout} labels={CART_LABELS} {...cartOptions(model.settings)}>
        <Sections model={model} sections={model.groups?.header ?? []} group="header" />
        <main id="conteudo" data-width={model.settings.page_layout === 'full' ? 'full' : undefined} data-page={model.page}>
          <Content model={model} />
        </main>
        <Sections model={model} sections={model.groups?.footer ?? []} group="footer" />
      </CartProvider>
      {store.cookies && <CookieNotice href={`/atendimento/${store.cookies.slug}`} />}
      <script type="module" src={__CLIENT_SCRIPT__} />
    </>
  )
}

declare const __CLIENT_SCRIPT__: string
