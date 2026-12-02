import { ListingView } from '../../src/listing'
import type { Props } from '../../src/shared'

function Popular({ title, terms }: { title: string | null; terms: string[] }) {
  return (
    <nav className="popular" aria-label={title || 'Os mais buscados'}>
      {title && <p className="eyebrow">{title}</p>}
      <div className="chips">
        {terms.map((term) => (
          <a key={term} href={`/busca?q=${encodeURIComponent(term)}`}>
            {term}
          </a>
        ))}
      </div>
    </nav>
  )
}

export default function SearchMain({ settings, store, model }: Props) {
  const term = model.page === 'listing' ? (model.listing.extra?.q ?? '') : ''
  // Com uma função, o termo entra como está: numa string, o replaceAll leria "$&" e "$'" do termo como padrões.
  const fill = (text: string | null) => (text ?? '').replaceAll('{busca}', () => term)
  const terms = model.page === 'search-empty' ? model.popular : model.page === 'listing' ? model.listing.popular : undefined
  const popular = settings.show_popular && terms?.length ? <Popular title={settings.popular_title} terms={terms} /> : null

  if (model.page === 'search-empty')
    return (
      <div className="listing">
        <header className="listing-head" data-style={settings.head}>
          <h1>Busca</h1>
          <p className="listing-count">{settings.short_text}</p>
        </header>
        {popular}
      </div>
    )

  return (
    model.page === 'listing' && (
      <ListingView store={store} listing={model.listing} settings={{ ...settings, show_subcategories: false }} globals={model.settings} title={fill(settings.title) || model.listing.title} empty={fill(settings.empty_text)} after={popular} />
    )
  )
}
