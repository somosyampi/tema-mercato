import { Video } from '@useyampi/store-components/video'
import { Block, EXAMPLE_IMAGE, Heading, Hint, type Props } from '../../src/shared'

export default function VideoSection({ id, settings, preview }: Props) {
  if (!settings.url && !preview) return null

  return (
    <Block settings={settings} name="video-block" labelledBy={settings.title ? `${id}-title` : undefined}>
      <div className="video-inner" data-layout={settings.layout}>
        <Heading settings={settings} id={`${id}-title`} />
        {settings.url ? (
          <Video url={settings.url} title={settings.title ?? ''} />
        ) : (
          <div className="video-example">
            <img src={EXAMPLE_IMAGE} alt="" />
            <Hint>Cole o endereço de um vídeo do YouTube no campo da seção.</Hint>
          </div>
        )}
      </div>
    </Block>
  )
}
