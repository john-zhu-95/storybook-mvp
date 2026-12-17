import Input from '../Input.vue'
import docs from '../docs/Input.md?raw'

export default {
  title: 'Components/Input',
  component: Input,
  argTypes: {
    modelValue: {
      control: 'text',
      description: '输入框的值',
    },
    placeholder: {
      control: 'text',
      description: '占位提示文字',
    },
    disabled: {
      control: 'boolean',
      description: '是否禁用输入框',
    },
  },
  parameters: {
    actions: ['input'],
    layout: 'padded',
  },
  docs: docs,
}

export const Default = {
  name: 'Default',
  args: {
    modelValue: '',
    placeholder: '请输入内容',
    disabled: false,
  },
  parameters: {
    background: '#ffffff',
  },
}

export const Disabled = {
  name: 'Disabled',
  args: {
    modelValue: '不可编辑',
    placeholder: '请输入内容',
    disabled: true,
  },
}