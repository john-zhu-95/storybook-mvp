import Button from '../Button.vue'
import docs from '../docs/Button.md?raw'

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
    
  },
  docs
}

export const Default = {
  name: 'Default',
  args: {
    label: '默认按钮',
    primary: false,
    size: 'medium',
  },
  parameters: {
    background: '#f4f8fb',
  },
}

export const Primary = {
  name: 'Primary',
  args: {
    label: '主要按钮',
    primary: true,
    size: 'medium',
  },
}

export const Minimal = {}