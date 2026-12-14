import { https } from '@useyampi/store-components/lib/home'
import type { CategoryValue, ImageValue, Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Block, Heading, Hint, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

type Tile = { id: number; name: string; href: string; cover: string | null }

function tiles(store: Store, items: { category: CategoryValue | null; image: ImageValue | null }[]): Tile[] {
  const covers = new Map(store.categories.flatMap((category) => [category, ...(category.children?.data ?? [])]).map((category) => [category.id, category.category_cover]))
  const chosen = items.flatMap(({ category, image }) => (category ? [{ ...category, cover: image?.url ?? covers.get(category.id) ?? null }] : []))
  const shown = chosen.length ? chosen : store.categories.slice(0, 12).map((category) => ({ ...category, cover: category.category_cover ?? null }))
  return shown.map(({ id, name, slug, cover }) => ({ id, name, href: `/${slug}`, cover: cover ? https(cover) : null }))
}

const EXAMPLES: Tile[] = ['Queijos', 'Cafés', 'Vinhos', 'Azeites', 'Doces', 'Pães'].map((name, index) => ({ id: -1 - index, name, href: '#', cover: null }))

export default function Categories({ id, settings, store, preview }: Props) {
  const real = tiles(store, settings.items)
  const found = real.length || !preview ? real : EXAMPLES
  if (!found.length) return null
  const columns = Number(settings.columns) || 6

  return (
    <Block settings={settings} name="categories" labelledBy={settings.title ? `${id}-title` : undefined}>
      <Heading settings={settings} id={`${id}-title`} />
      <ul className="category-list" data-shape={settings.shape} data-layout={settings.layout} style={{ '--columns': columns, '--shown': Math.min(columns, found.length) } as CSSProperties}>
        {found.map((category, index) => (
          <li key={category.id}>
            <a href={category.href}>
              {settings.shape !== 'label' && (
                <span className="category-cover" data-tint={index % 3}>
                  {category.cover ? <Image src={category.cover} alt="" fill sizes={`(min-width: 900px) ${Math.round(100 / columns)}vw, 30vw`} /> : <span className="initial" aria-hidden="true">
                      {category.name.charAt(0)}
                    </span>}
                </span>
              )}
              <span className={settings.names || settings.shape === 'label' || !category.cover ? 'category-name' : 'sr-only'}>{category.name}</span>
            </a>
          </li>
        ))}
      </ul>
      {!real.length && <Hint>Cadastre as categorias da loja ou escolha as que aparecem aqui.</Hint>}
    </Block>
  )
}
