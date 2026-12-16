import type { Component } from 'vue'
import { describe, expect, it } from 'vitest'
import { compileStories } from './compile'
import type { StoryModules } from './types'

const Button = {} as Component

const modules: StoryModules = {
  './Button.stories.ts': {
    default: {
      title: 'Components/Button',
      component: Button,
      argTypes: {
        label: {
          control: 'text',
        },
        primary: {
          control: 'boolean',
        },
      },
    },

    Default: {
      args: {
        label: '默认按钮',
        primary: false,
      },
    },

    Primary: {
      name: 'Primary',
      args: {
        label: '主要按钮',
        primary: true,
      },
    },
    Minimal: {},
  },
}

describe('compileStories', () => {
  it('compiles story variants into a manifest', () => {
    const stories = compileStories(modules)

    expect(stories).toHaveLength(3)

    expect(stories[0]).toMatchObject({
      id: 'components/button--default',
      title: 'Components/Button',
      name: 'Default',
      args: {
        label: '默认按钮',
        primary: false,
      },
    })

    expect(stories[1]).toMatchObject({
      id: 'components/button--primary',
      title: 'Components/Button',
      name: 'Primary',
      args: {
        label: '主要按钮',
        primary: true,
      },
    })
  })

  it('keeps argTypes from story metadata', () => {
    const [story] = compileStories(modules)

    expect(story.argTypes).toEqual({
      label: {
        control: 'text',
      },
      primary: {
        control: 'boolean',
      },
    })
  })

  it('merges variant parameters over story metadata', () => {
    const [story] = compileStories({
      './Button.stories.ts': {
        default: {
          title: 'Components/Button',
          component: Button,
          parameters: {
            background: '#111111',
            layout: 'centered',
          },
        },
        Default: {
          parameters: {
            background: '#f4f8fb',
          },
        },
      },
    })

    expect(story.parameters).toEqual({
      background: '#f4f8fb',
      layout: 'centered',
    })
  })

  it('uses safe defaults for minimal stories', () => {
    const stories = compileStories(modules)
    const story = stories.find((item) => item.name === 'Minimal')
  
    expect(story).toMatchObject({
      id: 'components/button--minimal',
      name: 'Minimal',
      args: {},
      argTypes: {
        label: {
          control: 'text',
        },
        primary: {
          control: 'boolean',
        },
      },
    })
  })
})

