import type { ArgType } from '@storybook-platform/core'
import type { Component } from 'vue'
import Button from './Button.vue'

export interface PreviewStory {
  id: string
  title: string
  name: string
  component: Component
  args: Record<string, unknown>
  argTypes: Record<string, ArgType>
}

export const storyManifest: Record<string, PreviewStory> = {
  'components/button--default': {
    id: 'components/button--default',
    title: 'Components/Button',
    name: 'Default',
    component: Button,
    args: {
      label: '默认按钮',
      primary: false,
      size: 'medium',
    },
    argTypes: {
      label: {
        control: 'text',
        description: '按钮显示的文字',
      },
      primary: {
        control: 'boolean',
        description: '是否使用主要按钮样式',
      },
      size: {
        control: 'select',
        options: ['small', 'medium', 'large'],
        description: '按钮尺寸',
      },
    },
  },

  'components/button--primary': {
    id: 'components/button--primary',
    title: 'Components/Button',
    name: 'Primary',
    component: Button,
    args: {
      label: '主要按钮',
      primary: true,
      size: 'medium',
    },
    argTypes: {
      label: {
        control: 'text',
      },
      primary: {
        control: 'boolean',
      },
      size: {
        control: 'select',
        options: ['small', 'medium', 'large'],
      },
    },
  },
}