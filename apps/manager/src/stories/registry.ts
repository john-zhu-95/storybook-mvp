import type { Component } from 'vue'
export interface ArgType {
    control: 'text' | 'number' | 'boolean' | 'select' | 'color'
    options?: string[]
    description?: string
  }
export interface StoryMeta {
  title: string
  component: Component
  argTypes?: Record<string, ArgType>
}

export interface StoryVariant {
  name?: string
  args?: Record<string, unknown>
}

export interface ResolvedStory {
  id: string
  title: string
  name: string
  component: Component
  args: Record<string, unknown>
  argTypes: Record<string, ArgType>
}

type StoryModule = {
  default: StoryMeta
  [key: string]: unknown
}

const modules = import.meta.glob('./*.stories.ts', {
  eager: true,
}) as Record<string, StoryModule>

export const stories: ResolvedStory[] = Object.values(modules).flatMap((module) => {
  const meta = module.default

  return Object.entries(module)
    .filter(([key]) => key !== 'default')
    .map(([key, value]) => {
      const variant = value as StoryVariant

      return {
        id: `${meta.title.toLowerCase().replaceAll(' ', '-') }--${key.toLowerCase()}`,
        title: meta.title,
        name: variant.name ?? key,
        component: meta.component,
        args: variant.args ?? {},
        argTypes: meta.argTypes ?? {},
      }
    })
})