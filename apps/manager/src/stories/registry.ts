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

const sources = import.meta.glob<string>(
  '../../../../packages/demo-components/src/stories/*.stories.ts',
  {
    eager: true,
    query: '?raw',
    import: 'default',
  },
)

const modulesWithSource = Object.fromEntries(
  Object.entries(modules).map(([path, module]) => [
    path,
    {
      ...module,
      default: {
        ...module.default,
        source: sources[path] ?? '',
      },
    },
  ]),
)

export const stories = compileStories(modulesWithSource)