import { Actions, Block, Lede, Title, type Props } from '../../src/shared'

export default function Text({ settings, store }: Props) {
  return (
    <Block settings={settings} name="text-block">
      <div className="text-inner" data-align={settings.align} data-width={settings.width} data-size={settings.size}>
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        <Title text={settings.title} />
        <Lede text={settings.text} />
        <Actions settings={settings} storeUrl={store.base_url} />
      </div>
    </Block>
  )
}
