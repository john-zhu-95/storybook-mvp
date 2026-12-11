import {
  compileStories,
  type StoryModule,
} from '@storybook-platform/compiler'

const modules = import.meta.glob<StoryModule>(
  '../../../../packages/demo-components/src/stories/*.stories.ts',
  {
    eager: true,
  },
)

export const stories = compileStories(modules)