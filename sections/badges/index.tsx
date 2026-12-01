import { Block, Heading, Icon, Stamp, type Props, type Settings } from '../../src/shared'

export default function Badges({ id, settings }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.label)
  if (!items.length) return null
  const stamp = settings.style !== 'simple'

  return (
    <Block settings={settings} name="badges" labelledBy={settings.title ? `${id}-title` : undefined}>
      <Heading settings={settings} id={`${id}-title`} />
      <ul className="seals" data-style={settings.style} data-count={items.length}>
        {items.map((item, index) => (
          <li key={index}>
            {stamp ? (
              <Stamp id={`${id}-selo-${index + 1}`} text={item.label} icon={item.icon} spin={settings.spin} decorative className="stamp seal" />
            ) : (
              <span className="seal-icon">
                <Icon name={item.icon} />
              </span>
            )}
            <span className="seal-text">
              <strong>{item.label}</strong>
              {item.text && <span>{item.text}</span>}
            </span>
          </li>
        ))}
      </ul>
    </Block>
  )
}
