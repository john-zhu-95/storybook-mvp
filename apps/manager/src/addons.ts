import { registerAddon } from '@storybook-platform/core'

registerAddon({
  id: 'controls',
  title: 'Controls',
  targetId: 'controls-panel',
  
})

registerAddon({
  id: 'docs',
  title: 'Documentation',
  targetId: 'docs-panel',
})

registerAddon({
  id: 'events',
  title: 'Events',
  targetId: 'events-panel',
})