import { Crumbs } from '@yampi/store-components/crumbs'
import { FILTERS_ID, FILTERS_LABELS, Filters } from '@yampi/store-components/filters'
import { prose } from '@yampi/store-components/lib/format'
import { fill, plural } from '@yampi/store-components/lib/labels'
import { listingHref, SORTS, toggleFilter, type Facet, type ListingState, type Sort } from '@yampi/store-components/lib/routes'
import type { Category } from '@yampi/store-components/lib/types'
import type { ListingPage, Store } from '@yampi/storefront-core/model'
import type { ReactNode } from 'react'
import { cardOptions, Products } from './card'
import type { Settings } from './shared'
import Link from './shims/link'

const SORT_ORDER: Sort[] = ['best_sellers', 'newest', 'rating', 'lowest_price', 'highest_price']
const LABELS = { ...FILTERS_LABELS, count_one: '{count} produto', count_other: '{count} produtos', results_one: 'Ver {count} produto', results_other: 'Ver {count} produtos' }

function findCategory(categories: Category[], slug: string) {
  for (const category of categories) {
    if (category.slug === slug) return { category, parent: null }
    const child = category.children?.data.find((item) => `${category.slug}/${item.slug}` === slug)
    if (child) return { category: child, parent: category }
  }
  return null
}

export function pageNumbers(page: number, pages: number) {
  const shown = [...new Set([1, page - 1, page, page + 1, pages])].filter((number) => number >= 1 && number <= pages).sort((a, b) => a - b)
  return shown.flatMap((number, index) => (index && number - shown[index - 1] > 1 ? ['…', number] : [number]))
}

function Pagination({ state, pages, href }: { state: ListingState; pages: number; href: (next: ListingState) => string }) {
  if (pages < 2) return null

  return (
    <nav aria-label="Paginação" className="pagination">
      {state.page > 1 ? (
        <Link href={href({ ...state, page: state.page - 1 })} rel="prev" className="pagination-step">
          Anterior
        </Link>
      ) : (
        <span className="pagination-step" aria-hidden="true" />
      )}
      <ol>
        {pageNumbers(state.page, pages).map((number, index) => (
          <li key={index}>
            {number === '…' ? (
              <span aria-hidden="true">…</span>
            ) : number === state.page ? (
              <span aria-current="page">{number}</span>
            ) : (
              <Link href={href({ ...state, page: number as number })} aria-label={`Página ${number}`}>
                {number}
              </Link>
            )}
          </li>
        ))}
      </ol>
      {state.page < pages ? (
        <Link href={href({ ...state, page: state.page + 1 })} rel="next" className="pagination-step">
          Próxima
        </Link>
      ) : (
        <span className="pagination-step" aria-hidden="true" />
      )}
    </nav>
  )
}

function FilterBar({ facets, state, href }: { facets: Facet[]; state: ListingState; href: (next: ListingState) => string }) {
  const picked = (facet: Facet) => facet.options.filter((option) => state.filters?.[facet.param]?.includes(option.value))
  const selected = facets.flatMap((facet) => picked(facet).map((option) => ({ facet, option })))

  return (
    <div className="filter-bar">
      {facets.map((facet) => (
        // O `name` faz os <details> se fecharem uns aos outros, como um menu.
        <details key={facet.param + facet.label} name="filtro" className="filter-pick">
          <summary>
            {facet.label}
            {picked(facet).length > 0 && <span className="count-badge">{picked(facet).length}</span>}
          </summary>
          <ul>
            {facet.options.map((option) => (
              <li key={option.value}>
                <Link href={href(toggleFilter(state, facet.param, option.value))} rel="nofollow" aria-current={state.filters?.[facet.param]?.includes(option.value) ? 'true' : undefined}>
                  {option.color ? <span className="swatch" style={{ background: option.color }} /> : <span className="check" />}
                  {option.label}
                  {option.count !== undefined && <span className="note">{option.count}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
      {selected.length > 0 && (
        <ul className="filters-selected">
          {selected.map(({ facet, option }) => (
            <li key={facet.param + option.value}>
              <Link href={href(toggleFilter(state, facet.param, option.value))} rel="nofollow" aria-label={`Remover filtro ${option.label}`}>
                {option.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href={href({ sort_by: state.sort_by, page: 1 })} rel="nofollow" className="filters-clear">
              Limpar filtros
            </Link>
          </li>
        </ul>
      )}
    </div>
  )
}

type Props = { store: Store; listing: ListingPage; settings: Settings; globals: Settings; title?: string; empty?: string; after?: ReactNode }

export function ListingView({ store, listing, settings, globals, title = listing.title, empty, after }: Props) {
  const { state, facets, products, total, pages } = listing
  const href = (next: ListingState) => listingHref(listing.base, next, listing.extra)
  const found = listing.context === 'category' ? findCategory(store.categories, listing.slug) : null
  const parent = found?.parent ?? found?.category
  const siblings = settings.show_subcategories ? (parent?.children?.data ?? []) : []
  const layout = String(globals.listing_filters ?? 'sidebar')
  const shownFacets =
    layout === 'hidden' ? [] : facets.filter(({ param }) => (globals.filter_brands !== false || !param.startsWith('brand')) && (globals.filter_categories !== false || !param.startsWith('categor')))
  const open = globals.filters_open && globals.filters_open !== 'all' ? Number(globals.filters_open) : undefined
  const filtering = Object.values(state.filters ?? {}).flat().length
  const sorts: [Sort | undefined, string][] = [[undefined, 'Destaques'], ...SORT_ORDER.filter((sort) => settings[`sort_${sort}`]).map((sort): [Sort, string] => [sort, SORTS[sort]])]
  const current = sorts.find(([sort]) => sort === state.sort_by)?.[1] ?? 'Destaques'
  const columns = Number(settings.columns) || 4
  const mobile = Number(settings.columns_mobile) || 2

  return (
    <div className="listing" data-filters={layout} data-align={settings.title_align}>
      <header className="listing-head" data-style={settings.head}>
        {settings.show_breadcrumbs && <Crumbs trail={found?.parent ? [{ name: found.parent.name, href: `/${found.parent.slug}` }] : []} current={title} siteUrl={listing.siteUrl} />}
        <h1>{title}</h1>
        {settings.show_count && <p className="listing-count">{plural(LABELS.count_one, LABELS.count_other, total)}</p>}
        {parent && siblings.length > 0 && (
          <nav aria-label="Subcategorias" className="chips">
            <Link href={`/${parent.slug}`} aria-current={found?.parent ? undefined : 'page'}>
              Tudo
            </Link>
            {siblings.map((child) => (
              <Link key={child.id} href={`/${parent.slug}/${child.slug}`} aria-current={child.id === found?.category.id ? 'page' : undefined}>
                {child.name}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <div className="toolbar">
        {shownFacets.length > 0 && (
          <button className="filters-open" popoverTarget={FILTERS_ID}>
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
              <circle cx="16" cy="7" r="2" />
              <circle cx="10" cy="17" r="2" />
            </svg>
            {LABELS.filter}
            {filtering > 0 && <span className="count-badge">{filtering}</span>}
          </button>
        )}
        {layout === 'top' && shownFacets.length > 0 && <FilterBar facets={shownFacets} state={state} href={href} />}
        <details className="sort">
          <summary>
            Ordenar: <strong>{current}</strong>
          </summary>
          <ul>
            {sorts.map(([sort, label]) => (
              <li key={label}>
                <Link href={href({ ...state, sort_by: sort, page: 1 })} aria-current={sort === state.sort_by ? 'true' : undefined} rel="nofollow">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      </div>

      <div className="listing-body">
        <Filters facets={shownFacets} state={state} base={listing.base} extra={listing.extra} total={total} open={open} exclusive={globals.filters_exclusive === true} labels={LABELS} />
        <div className="listing-results">
          {products.length > 0 ? <Products products={products} options={cardOptions(globals)} columns={columns} mobile={mobile} eager={2} /> : <p className="empty">{empty || 'Nenhum produto encontrado.'}</p>}
          <Pagination state={state} pages={pages} href={href} />
          {pages > 1 && <p className="pagination-note">{fill('Página {page} de {pages}', { page: state.page, pages })}</p>}
        </div>
      </div>

      {settings.show_description && listing.description && state.page === 1 && <section className="prose listing-about" dangerouslySetInnerHTML={{ __html: prose(listing.description, 2) }} />}
      {after}
    </div>
  )
}
