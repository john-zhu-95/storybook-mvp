import {
  compileStories,
  type StoryModule,
} from '@storybook-platform/compiler'
import * as buttonStories from './stories/Button.stories'

const modules: Record<string, StoryModule> = {
  './Button.stories.ts': buttonStories as StoryModule,
}

const compiledStories = compileStories(modules)

export const storyManifest = Object.fromEntries(
  compiledStories.map((story) => [story.id, story]),
)