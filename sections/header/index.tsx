import { CartButton } from '@useyampi/store-components/cart'
import { CloseIcon, MenuIcon } from '@useyampi/store-components/icons'
import { toRoute } from '@useyampi/store-components/lib/routes'
import { SearchBox } from '@useyampi/store-components/search'
import { lines, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const CART_LABELS = { open_one: 'Abrir sacola, {count} item', open_other: 'Abrir sacola, {count} itens' }

export default function Header({ settings, store, model }: Props) {
  const { header_layout: layout = 'left', menu_style: menu = 'links', mobile_menu: opened, header_sticky: sticky = true, header_transparent: transparent, logo_width: width = 152 } = model.settings
  const categories = settings.categories !== false ? store.categories : []
  const promotions = settings.promotions ? store.promotions : []
  const links = (settings.links as Settings[]).filter((link) => link.label && link.link)
  const first = model.page === 'home' ? model.sections[0] : undefined
  // ponytail: transparente só sobre o banner que abre a página inicial, e ali sem fixar; fixo e transparente pede saber a altura do cabeçalho.
  const over = transparent === true && first?.type === 'hero' && ['overlay', 'image'].includes(first.settings.layout as string) && (first.settings.banners as unknown[]).length > 0

  return (
    <header className="header" data-layout={layout} data-menu={layout === 'minimal' ? 'drawer' : menu} data-sticky={(sticky && !over) || undefined} data-over={over || undefined}>
      <div className="bar">
        <button className="icon-button menu-open" popoverTarget="menu" aria-label="Abrir menu">
          <MenuIcon />
          <span className="menu-open-label">Menu</span>
        </button>

        <a href="/" className="logo">
          {store.logo_url ? <Image src={store.logo_url} alt={store.name} fill sizes={`${width}px`} loading="eager" /> : store.name}
        </a>

        <nav id="menu" popover="auto" className="menu" aria-label="Menu" data-full={opened === 'full' || undefined}>
          <p className="menu-head">
            <span>Menu</span>
            <button className="icon-button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Fechar menu">
              <CloseIcon />
            </button>
          </p>
          <ul>
            {categories.map((category) => (
              <li key={category.id}>
                <a href={`/${category.slug}`}>{category.name}</a>
                {category.children?.data.length ? (
                  <ul>
                    <li>
                      <a href={`/${category.slug}`}>Tudo em {category.name}</a>
                    </li>
                    {category.children.data.map((child) => (
                      <li key={child.id}>
                        <a href={`/${category.slug}/${child.slug}`}>{child.name}</a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
            {promotions.map((promotion) => (
              <li key={promotion.slug}>
                <a href={`/promocoes/${promotion.slug}`} className="menu-sale">
                  {promotion.name}
                </a>
              </li>
            ))}
            {links.map((link) => (
              <li key={link.label}>
                <Link href={toRoute(link.link, store.base_url)}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <SearchBox
          endpoint={model.searchUrl}
          storeId={store.id}
          complete={settings.search_complete !== false}
          popular={settings.search_popular !== false}
          terms={lines(settings.search_terms)}
          labels={{ ...(settings.search_placeholder && { placeholder: settings.search_placeholder }), ...(settings.search_title && { top: settings.search_title }) }}
        />

        <CartButton labels={CART_LABELS} />
      </div>
    </header>
  )
}
