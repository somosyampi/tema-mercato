import { Block, Heading, Icon, type Props, type Settings } from '../../src/shared'

export default function Delivery({ id, settings }: Props) {
  const steps = (settings.steps as Settings[]).filter((step) => step.title)
  if (!steps.length) return null

  return (
    <Block settings={settings} name="delivery" labelledBy={settings.title ? `${id}-title` : undefined}>
      <Heading settings={settings} id={`${id}-title`} />
      <ol className="steps" data-layout={settings.layout} data-numbers={settings.numbers || undefined} data-count={steps.length}>
        {steps.map((step, index) => (
          <li key={index}>
            <span className="step-mark">
              <Icon name={step.icon} />
              {settings.numbers && (
                <span className="step-number" aria-hidden="true">
                  {index + 1}
                </span>
              )}
            </span>
            <span className="step-text">
              <strong>{step.title}</strong>
              {step.text && <span>{step.text}</span>}
            </span>
          </li>
        ))}
      </ol>
      {settings.note && (
        <p className="delivery-note">
          <Icon name="calendar" />
          {settings.note}
        </p>
      )}
    </Block>
  )
}
