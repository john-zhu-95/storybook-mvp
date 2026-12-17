import type { Component } from 'vue'
import type { ArgType } from '@storybook-platform/core'

export interface StoryModule {
  default: {
    title: string
    component: Component
    argTypes?: Record<string, ArgType>
    docs?: string
    source?: string
    parameters?: Record<string, unknown>
    decorators?: Component[]
    tags?: string[]
  }

  [storyName: string]: unknown
}

export interface CompiledStory {
  id: string
  title: string
  name: string
  component: Component
  args: Record<string, unknown>
  argTypes: Record<string, ArgType>
  docs?: string
  source?: string
  parameters?: Record<string, unknown>
  decorators?: Component[]
  tags?: string[] 
}

export interface StoryVariant {
    name?: string
    args?: Record<string, unknown>
    parameters?: Record<string, unknown>
    tags?: string[]
  }

export type StoryModules = Record<string, StoryModule>