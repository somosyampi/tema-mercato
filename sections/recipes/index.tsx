import { toRoute } from '@useyampi/store-components/lib/routes'
import type { CSSProperties } from 'react'
import { Actions, Blank, Block, Heading, Icon, Photo, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

const BLANKS = ['pot', 'cheese', 'jar', 'cup']

export default function Recipes({ id, settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title)
  if (!items.length) return null
  const columns = Number(settings.columns) || 3
  const scroll = settings.layout === 'scroll'

  return (
    <Block settings={settings} name="recipes" labelledBy={settings.title ? `${id}-title` : undefined}>
      <Heading settings={settings} id={`${id}-title`} aside={<Actions settings={settings} storeUrl={store.base_url} prefixes={['cta']} />} />
      <ul className={scroll ? 'recipe-list rail' : 'recipe-list'} tabIndex={scroll ? 0 : undefined} aria-label={scroll ? 'Receitas' : undefined} data-card={settings.card} style={{ '--columns': columns, '--per-view': columns } as CSSProperties}>
        {items.map((item, index) => {
          const body = (
            <>
              {item.image ? <Photo image={item.image} sizes={`(min-width: 900px) ${Math.round(100 / columns)}vw, 82vw`} className="recipe-photo" /> : <Blank icon={BLANKS[index % BLANKS.length]} className="recipe-photo" />}
              <div className="recipe-text">
                {item.tag && <span className="tag">{item.tag}</span>}
                <h3>{item.title}</h3>
                {(item.time || item.serves) && (
                  <span className="recipe-meta">
                    {item.time && (
                      <span>
                        <Icon name="clock" />
                        {item.time}
                      </span>
                    )}
                    {item.serves && (
                      <span>
                        <Icon name="pot" />
                        {item.serves}
                      </span>
                    )}
                  </span>
                )}
              </div>
            </>
          )

          return (
            <li key={index} className="recipe" data-tint={index % 3}>
              {item.link ? (
                <Link href={toRoute(item.link, store.base_url)} className="recipe-link">
                  {body}
                </Link>
              ) : (
                <div className="recipe-link">{body}</div>
              )}
            </li>
          )
        })}
      </ul>
    </Block>
  )
}
