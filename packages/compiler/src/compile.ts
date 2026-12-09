import type {
    CompiledStory,
    StoryModule,
    StoryModules,
    StoryVariant,
  } from './types'
  
  function createStoryId(title: string, name: string) {
    const normalizedTitle = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
  
    const normalizedName = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
  
    return `${normalizedTitle}--${normalizedName}`
  }
  
  export function compileStories(
    modules: StoryModules,
  ): CompiledStory[] {
    return Object.values(modules).flatMap((module: StoryModule) => {
      const meta = module.default
  
      return Object.entries(module)
        .filter(([key]) => key !== 'default')
        .map(([key, value]) => {
          const variant = value as StoryVariant
  
          return {
            id: createStoryId(meta.title, key),
            title: meta.title,
            name: variant.name ?? key,
            component: meta.component,
            args: variant.args ?? {},
            argTypes: meta.argTypes ?? {},
          }
        })
    })
  }