import {
  compileStories,
  type StoryModule,
} from '@storybook-platform/compiler'

const modules = import.meta.glob('./*.stories.ts', {
  eager: true,
}) as Record<string, StoryModule>

export const stories = compileStories(modules)