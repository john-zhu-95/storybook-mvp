<script setup lang="ts">
import {
  computed,
  nextTick,
  onMounted,
  onUnmounted,
  ref,
  toRaw,
  watch,
} from 'vue'
import ControlsPanel from './components/ControlsPanel.vue'
import { stories } from './stories/registry'
import type { UpdateArgsMessage } from '@storybook-platform/core'

const previewReady = ref(false)

const searchQuery = ref('')

const filteredStories = computed(() => {
  const keyword = searchQuery.value.trim().toLowerCase()

  if (!keyword) {
    return stories
  }

  return stories.filter((story) => {
    return `${story.title} ${story.name}`
      .toLowerCase()
      .includes(keyword)
  })
})

function handlePreviewMessage(event: MessageEvent<unknown>) {
  if (
    typeof event.data !== 'object' ||
    event.data === null ||
    (event.data as { type?: unknown }).type !== 'PREVIEW_READY'
  ) {
    return
  }

  previewReady.value = true
  sendArgsToPreview()
}

const previewUrl = 'http://localhost:5175'
const previewFrame = ref<HTMLIFrameElement | null>(null)
const selectedStoryId = ref(stories[0]?.id ?? '')

const selectedStory = computed(() => {
  return stories.find((story) => story.id === selectedStoryId.value)
})

const storyArgs = ref<Record<string, unknown>>({})

function sendArgsToPreview() {
  if (!previewReady.value) {
    return
  }

  const target = previewFrame.value?.contentWindow

  if (!target || !selectedStory.value) {
    return
  }
  const message: UpdateArgsMessage = {
    type: 'UPDATE_ARGS',
    storyId: selectedStory.value.id,
    args: structuredClone(toRaw(storyArgs.value)),
  }
  target.postMessage(message, previewUrl)
}
onMounted(() => {
  window.addEventListener('message', handlePreviewMessage)
})

onUnmounted(() => {
  window.removeEventListener('message', handlePreviewMessage)
})
watch(
  selectedStory,
  (story) => {
    storyArgs.value = story ? { ...story.args } : {}
    nextTick(sendArgsToPreview)
  },
  { immediate: true },
)

watch(
  storyArgs,
  () => {
    sendArgsToPreview()
  },
  { deep: true },
)
</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <div class="logo">S</div>

      <div>
        <p class="eyebrow">COMPONENT WORKBENCH</p>
        <h1>Storybook Platform</h1>
      </div>
    </header>

    <div class="workspace">
      <aside class="sidebar">
        <input
  v-model="searchQuery"
  class="search"
  placeholder="搜索组件"
/>

        <p class="section-title">COMPONENTS</p>

        <button
          v-for="story in filteredStories"
          :key="story.id"
          class="story-item"
          :class="{ active: selectedStoryId === story.id }"
          @click="selectedStoryId = story.id"
        >
          ◇ {{ story.title.split('/').at(-1) }} / {{ story.name }}
        </button>
      </aside>

      <main class="content" v-if="selectedStory">
        <p class="breadcrumb">{{ selectedStory.title }}</p>
        <h2>{{ selectedStory.name }}</h2>

        <section class="preview-layout">
  <section class="preview-card">
    <div class="preview-title">Preview</div>

    <div class="preview-area">
  <iframe
    ref="previewFrame"
    class="preview-frame"
    :src="previewUrl"
    title="Component preview"
    @load="sendArgsToPreview"
  />
</div>
  </section>

  <ControlsPanel
    v-model="storyArgs"
    :arg-types="selectedStory.argTypes"
  />
</section>
      </main>

      <main class="content" v-else>
        <h2>No stories found</h2>
      </main>
    </div>
  </div>
</template>