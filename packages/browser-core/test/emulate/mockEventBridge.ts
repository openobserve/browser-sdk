import { DefaultPrivacyLevel } from '../../src/domain/configuration'
import { BridgeCapability } from '../../src/transport'
import type { BrowserWindowWithEventBridge, OpenObserveEventBridge } from '../../src/transport'
import { registerCleanupTask } from '../registerCleanupTask'

export function mockEventBridge({
  allowedWebViewHosts = [window.location.hostname],
  privacyLevel = DefaultPrivacyLevel.MASK,
  capabilities = [BridgeCapability.RECORDS],
  isTraceSampled,
}: {
  allowedWebViewHosts?: string[]
  privacyLevel?: DefaultPrivacyLevel
  capabilities?: BridgeCapability[]
  isTraceSampled?: boolean
} = {}) {
  const eventBridge: OpenObserveEventBridge = {
    send: (_msg: string) => undefined,
    getAllowedWebViewHosts: () => JSON.stringify(allowedWebViewHosts),
    getCapabilities: () => JSON.stringify(capabilities),
    getPrivacyLevel: () => privacyLevel,
    getIsTraceSampled: isTraceSampled !== undefined ? () => String(isTraceSampled) as 'true' | 'false' : undefined,
  }

  ;(window as BrowserWindowWithEventBridge).OpenObserveEventBridge = eventBridge

  registerCleanupTask(() => {
    delete (window as BrowserWindowWithEventBridge).OpenObserveEventBridge
  })
  return eventBridge
}
