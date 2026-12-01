import { Block, Icon, type Props, type Settings } from '../../src/shared'

export default function Perks({ settings }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title || item.text)
  if (!items.length) return null

  return (
    <Block settings={settings} name="perks">
      <ul className="perk-list" data-layout={settings.layout} data-icons={settings.icon_style} data-count={items.length}>
        {items.map((item, index) => (
          <li key={index}>
            <span className="perk-icon">
              <Icon name={item.icon} />
            </span>
            <span>
              {item.title && <strong>{item.title}</strong>}
              {item.text && <span>{item.text}</span>}
            </span>
          </li>
        ))}
      </ul>
    </Block>
  )
}
