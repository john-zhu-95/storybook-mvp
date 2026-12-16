import { registerAddon } from '@storybook-platform/core'

registerAddon({
  id: 'controls',
  title: 'Controls',
  targetId: 'controls-panel',
  panel: 'controls'
})

registerAddon({
  id: 'docs',
  title: 'Documentation',
  targetId: 'docs-panel',
  panel: 'docs'
})

registerAddon({
  id: 'events',
  title: 'Events',
  targetId: 'events-panel',
  panel: 'events'
})