import type { CollectionValue } from '@useyampi/storefront-core/model'
import { cardOptions, ExampleProducts, Products } from '../../src/card'
import { Block, Heading, Hint, type Props } from '../../src/shared'

export default function Shelf({ id, settings, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const options = cardOptions(model.settings)
  const columns = Number(settings.columns) || 4

  if (!collection?.products.length)
    return (
      preview && (
        <Block settings={settings} name="shelf">
          <Heading settings={settings} title={settings.title || 'Vitrine de coleção'} />
          <ExampleProducts options={options} columns={columns} count={columns} />
          <Hint>Escolha uma coleção para mostrar os produtos dela.</Hint>
        </Block>
      )
    )

  const products = settings.layout === 'grid' ? collection.products.slice(0, columns * (Number(settings.rows) || 1)) : collection.products
  const link = settings.link_label ? (
    <a href={`/${collection.slug}/l`} className="more">
      {settings.link_label}
    </a>
  ) : undefined

  return (
    <Block settings={settings} name="shelf" labelledBy={`${id}-title`}>
      <Heading settings={settings} id={`${id}-title`} title={settings.title || collection.name} aside={link} />
      <Products products={products} options={options} columns={columns} layout={settings.layout} />
    </Block>
  )
}
