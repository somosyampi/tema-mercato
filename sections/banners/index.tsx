import type { Banner } from '@useyampi/store-components/lib/home'
import { Art, Block, exampleBanner, type Props } from '../../src/shared'

const SIZES: Record<string, string[]> = {
  row: ['100vw', '(min-width: 700px) 50vw, 100vw', '(min-width: 700px) 33vw, 100vw'],
  mosaic: ['(min-width: 700px) 66vw, 100vw', '(min-width: 700px) 33vw, 100vw'],
}

export default function Banners({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [exampleBanner(-1), exampleBanner(-2)]
  if (!banners.length) return null
  const layout = banners.length === 1 ? 'row' : settings.layout
  const sizes = (index: number) => (layout === 'stack' ? '100vw' : layout === 'mosaic' ? SIZES.mosaic[index ? 1 : 0] : SIZES.row[banners.length - 1])

  return (
    <Block settings={settings} name="banners" bleed={settings.full}>
      <div className="banner-grid" data-layout={layout} data-count={banners.length} data-flip={settings.flip || undefined} data-rounded={settings.rounded || undefined}>
        {banners.map((banner, index) => (
          <Art key={banner.id} banner={banner} storeUrl={store.base_url} sizes={sizes(index)} />
        ))}
      </div>
    </Block>
  )
}
