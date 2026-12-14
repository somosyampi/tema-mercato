import { LandingGuarantees } from '@useyampi/store-components/landing-guarantees'
import { Icon, type Props } from '../../src/shared'

const ICON_NAMES: Record<string, string> = { return: 'refresh' }

export default function KitGuarantees({ settings, model }: Props) {
  return model.page === 'landing' && <LandingGuarantees settings={settings} icon={(name) => <Icon name={ICON_NAMES[name] ?? name} />} />
}
