import Button from '../Button.vue'
import docs from '../docs/Button.md?raw'
import WithPanel from '../decorators/WithPanel.vue'

export default {
  title: 'Components/Button',
  component: Button,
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
      control: 'radio',
      options: ['small', 'medium', 'large'],
      description: '按钮尺寸',
    },
    width: {
      control: 'range',
      min: 80,
      max: 240,
      step: 8,
      description: '按钮宽度',
    },
    scheduled: {
      control: 'date',
      description: '计划日期',
    },
    tags: {
      control: 'check',
      options: ['new', 'beta', 'stable'],
      description: '按钮标签',
    },
    meta: {
      control: 'object',
      description: '附加信息',
    },
  },
  parameters: {
    actions: ['click'],
    layout: 'centered',
  },
  decorators: [WithPanel],
  docs
}

export const Default = {
  name: 'Default',
  args: {
    label: '默认按钮',
    primary: false,
    size: 'medium',
    width: 120,
    scheduled: '2026-12-17',
    tags: ['stable'],
    meta: {owner: 'design' },
    
  },
  parameters: {
    background: '#f4f8fb',
  },
  tags: ['stable'],

}

export const Primary = {
  name: 'Primary',
  args: {
    label: '主要按钮',
    primary: true,
    size: 'medium',
    width: 120,
    scheduled: '2026-12-17',
    tags: ['stable'],
    meta: {owner: 'design' },
  },
}

export const Minimal = {
  args: {
    width: 120,
    scheduled: '2026-12-17',
    tags: ['stable'],
    meta: {owner: 'design' },
  },
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['experimental']
}