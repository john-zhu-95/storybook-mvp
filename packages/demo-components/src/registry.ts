import type { Component } from 'vue'
import Button from './Button.vue'

export const storyComponents: Record<string, Component> = {
  'components/button--default': Button,
  'components/button--primary': Button,
}