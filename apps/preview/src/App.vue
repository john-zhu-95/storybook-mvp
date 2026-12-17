<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'
import type {
  UpdateArgsMessage,
  UpdatePreviewStyleMessage,
  ComponentEventMessage,
} from '@storybook-platform/core'
import { storyManifest } from '@storybook-platform/demo-components'
import StoryDecorator from './components/StoryDecorator.vue'

const storyId = ref('components/button--default')
const theme = ref<'light' | 'dark'>('light')


const args = reactive<Record<string, unknown>>({
  ...storyManifest['components/button--default'].args,
})


function isUpdatePreviewStyleMessage(
  value: unknown,
): value is UpdatePreviewStyleMessage {
  return (
    typeof value === 'object' &&
    value !== null &&
    (value as { type?: unknown }).type === 'UPDATE_PREVIEW_STYLE'
  )
}


const currentStory = computed(() => {
  return storyManifest[storyId.value]
})

const currentComponent = computed(() => {
  return currentStory.value?.component
})

const layoutClass = computed(() => {
  const layout = currentStory.value?.parameters?.layout

  if (layout === 'centered' || layout === 'padded' || layout === 'fullscreen') {
    return `layout-${layout}`
  }

  return 'layout-padded'
})

function isUpdateArgsMessage(
  value: unknown,
): value is UpdateArgsMessage {
  return (
    typeof value === 'object' &&
    value !== null &&
    (value as { type?: unknown }).type === 'UPDATE_ARGS'
  )
}
function replaceArgs(nextArgs: Record<string, unknown>) {
  Object.keys(args).forEach((key) => {
    delete args[key]
  })

  Object.assign(args, nextArgs)
}

function handleComponentEvent(eventName: string) {
  const actions = currentStory.value?.parameters?.actions

  if (!Array.isArray(actions) || !actions.includes(eventName)) {
    return
  }

  sendComponentEvent(eventName)
}
function sendComponentEvent(eventName: string) {
  const parentOrigin = document.referrer
  ? new URL(document.referrer).origin
  : null

if (!parentOrigin) {
  return
}

  const message: ComponentEventMessage = {
    type: 'COMPONENT_EVENT',
    storyId: storyId.value,
    eventName,
  }

  window.parent.postMessage(message, parentOrigin)
}
function handleMessage(event: MessageEvent<unknown>) {
  const parentOrigin = document.referrer
  ? new URL(document.referrer).origin
  : null

if (parentOrigin && event.origin !== parentOrigin) {
  return
}

if (
  typeof event.data === 'object' &&
  event.data !== null &&
  (event.data as { type?: unknown }).type === 'UPDATE_GLOBALS'
) {
  const nextTheme = (event.data as { theme?: unknown }).theme
  theme.value = nextTheme === 'dark' ? 'dark' : 'light'
  return
}
  if (isUpdatePreviewStyleMessage(event.data)) {
  document.body.style.background = event.data.background
  const previewRoot = document.querySelector<HTMLElement>('.preview-runtime')

if (previewRoot) {
  previewRoot.style.background = event.data.background
}
  return
}
  if (!isUpdateArgsMessage(event.data)) {
    return
  }

  storyId.value = event.data.storyId

const story = storyManifest[storyId.value]

if (!story) {
  return
}

replaceArgs({
  ...story.args,
  ...event.data.args,
})
}

onMounted(() => {
  window.addEventListener('message', handleMessage)

  const parentOrigin = document.referrer
  ? new URL(document.referrer).origin
  : null

if (!parentOrigin) {
  return
}

  window.parent.postMessage(
    {
      type: 'PREVIEW_READY',
    },
    parentOrigin,
  )
})

onUnmounted(() => {
  window.removeEventListener('message', handleMessage)
})
</script>

<template>
  <main class="preview-runtime" :class="layoutClass" :data-theme="theme">
    <p class="runtime-label">PREVIEW RUNTIME ({{ theme }})</p>

    <StoryDecorator v-if="currentComponent" :decorators="currentStory?.decorators ?? []">
  <component
    
    :is="currentComponent"
    v-bind="args"
    @click="handleComponentEvent('click')"
    @input="handleComponentEvent('input')"
  />
</StoryDecorator>

    <p v-else class="error-message">
      Story not found: {{ storyId }}
    </p>
  </main>
</template>

<style scoped>
.error-message {
  color: #c2414b;
  font-size: 14px;
}
</style>