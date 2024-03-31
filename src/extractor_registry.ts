import type { ComponentType } from 'react'
import type {
  ExtractorDescriptor,
  ExtractorId,
  RolePanelKey,
} from '@shared/types/extractor'

/**
 * Props handed to a role panel implementation. Kept intentionally minimal so
 * future extractors can read or ignore them as needed; richer per-extractor
 * context goes through hooks the extractor itself supplies.
 */
export interface RolePanelProps {
  jobId?: string
  sourceId?: string
}

export interface ExtractorRegistration {
  descriptor: ExtractorDescriptor
  /** Components that fill the four bottom-row slots. Optional — extractors
   *  that don't need a slot leave it undefined and the shell renders a
   *  neutral placeholder. */
  rolePanels: Partial<Record<RolePanelKey, ComponentType<RolePanelProps>>>
}

const registry = new Map<ExtractorId, ExtractorRegistration>()

export function registerExtractor(reg: ExtractorRegistration): void {
  registry.set(reg.descriptor.id, reg)
}

export function getExtractor(id: ExtractorId): ExtractorRegistration | undefined {
  return registry.get(id)
}

export function listExtractors(): ExtractorRegistration[] {
  return Array.from(registry.values())
}
