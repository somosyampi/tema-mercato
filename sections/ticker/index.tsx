import { Block, Icon, type Props, type Settings } from '../../src/shared'

export default function Ticker({ settings }: Props) {
  const items = (settings.items as Settings[]).map((item) => item.text as string).filter(Boolean)
  if (!items.length) return null
  const still = settings.speed === 'still'
  // Cada metade da faixa precisa ser mais larga que a tela, para a volta não deixar um buraco.
  const repeated = still ? items : Array.from({ length: Math.ceil(12 / items.length) }, () => items).flat()
  const row = repeated.map((text, index) => (
    <li key={index} data-copy={index >= items.length || undefined}>
      {text}
      {settings.icon === 'dot' ? <span className="ticker-dot" /> : <Icon name={settings.icon} className="ticker-icon" />}
    </li>
  ))

  return (
    <Block settings={{ ...settings, panel: 'band' }} name="ticker" bleed>
      <ul className="sr-only">
        {items.map((text, index) => (
          <li key={index}>{text}</li>
        ))}
      </ul>
      <div className="ticker-track" aria-hidden="true" data-speed={settings.speed} data-size={settings.size} data-font={settings.font} data-tilt={settings.tilt || undefined}>
        <ul>{row}</ul>
        {!still && <ul>{row}</ul>}
      </div>
    </Block>
  )
}
