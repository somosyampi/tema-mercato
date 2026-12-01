import { cardOptions, Products } from '../../src/card'
import { Block, Heading, Hint, type Props } from '../../src/shared'

export default function ProductRelated({ id, settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  if (!model.product.similars.length) return preview && <Hint>Este produto não tem produtos relacionados. A seção aparece nos que têm.</Hint>

  return (
    <Block settings={settings} name="related" labelledBy={`${id}-title`}>
      <Heading settings={settings} id={`${id}-title`} />
      <Products products={model.product.similars} options={cardOptions(model.settings)} columns={Number(settings.columns) || 4} layout={settings.layout} />
    </Block>
  )
}
