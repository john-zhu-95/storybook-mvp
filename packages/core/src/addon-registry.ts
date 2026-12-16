import type { Addon } from './addons'

const addons: Addon[] = []

export function registerAddon(addon: Addon) {
  addons.push(addon)
}

export function getAddons() {
  return [...addons]
}