import { JsonLd } from '@useyampi/store-components/json-ld'
import type { RichText as Value } from '@useyampi/store-components/lib/rich-text'
import { RichText } from '@useyampi/store-components/rich-text'
import { Block, Heading, type Props, type Settings } from '../../src/shared'

const plain = (value: Value) =>
  value
    .flatMap((block) => (block.type === 'paragraph' ? [block.children] : block.items))
    .map((runs) => runs.map((run) => run.text).join(''))
    .join(' ')

export default function Faq({ id, settings }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.question)
  if (!items.length) return null

  return (
    <Block settings={settings} name="faq" labelledBy={settings.title ? `${id}-title` : undefined}>
      <div className="faq-inner" data-layout={settings.layout}>
        <Heading settings={settings} id={`${id}-title`} />
        <div className="faq-list">
          {items.map((item, index) => (
            <details key={index} className="faq-item" open={settings.open_first && index === 0}>
              <summary>{item.question}</summary>
              <RichText value={item.answer ?? []} />
            </details>
          ))}
        </div>
      </div>
      <JsonLd
        data={{
          '@type': 'FAQPage',
          mainEntity: items.map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: plain(item.answer ?? []) } })),
        }}
      />
    </Block>
  )
}
