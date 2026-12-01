import { ListingView } from '../../src/listing'
import type { Props } from '../../src/shared'

export default function ListingMain({ settings, store, model }: Props) {
  return model.page === 'listing' && <ListingView store={store} listing={model.listing} settings={settings} globals={model.settings} />
}
