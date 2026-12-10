import {
  buttonStories,
  inputStories,
} from '@storybook-platform/demo-components'
import {
  compileStories,
  type StoryModule,
} from '@storybook-platform/compiler'

const modules: Record<string, StoryModule> = {
  './Button.stories.ts': buttonStories as StoryModule,
  './Input.stories.ts': inputStories as StoryModule,
}

export const stories = compileStories(modules)