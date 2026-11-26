import type { Component } from 'vue'
import Button from './Button.vue'

export interface PreviewStory {
  id: string
  title: string
  name: string
  component: Component
}

export const storyManifest: Record<string, PreviewStory> = {
  'components/button--default': {
    id: 'components/button--default',
    title: 'Components/Button',
    name: 'Default',
    component: Button,
  },
  'components/button--primary': {
    id: 'components/button--primary',
    title: 'Components/Button',
    name: 'Primary',
    component: Button,
  },
}