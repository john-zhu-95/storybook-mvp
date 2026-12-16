import type { Addon } from './addons'

const addons: Addon[] = []

export function registerAddon(addon: Addon) {
  if (addons.some((item) => item.id === addon.id)) {
    return
  }
  addons.push({
    ...addon,
    enabled: addon.enabled ?? true,
  })
}

export function getAddons() {
  return addons.filter((addon) => addon.enabled !== false)
}

export function getAddon(id: string) {
  return addons.find((addon) => addon.id === id)
}