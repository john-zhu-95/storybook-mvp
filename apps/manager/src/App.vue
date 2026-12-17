<script setup lang="ts">
import { marked } from 'marked'
import {
  computed,
  nextTick,
  onMounted,
  onUnmounted,
  ref,
  watch,
} from 'vue'
import ControlsPanel from './components/ControlsPanel.vue'
import { stories } from './stories/registry'
import type { UpdateArgsMessage, ComponentEventMessage } from '@storybook-platform/core'
import { getAddons, getAddon } from '@storybook-platform/core'

const previewReady = ref(false)
const previewScale = ref(1)
const previewViewportOptions = [
  { id: 'desktop', label: 'Desktop', width: '100%' },
  { id: 'tablet', label: 'Tablet', width: '768px' },
  { id: 'mobile', label: 'Mobile', width: '375px' },
]
const previewViewport = ref('desktop')
const previewFrameStyle = computed(() => {
  const option = previewViewportOptions.find((item) => item.id === previewViewport.value)

  return {
    width: option?.width ?? '100%',
    height: previewViewport.value === 'desktop' ? '330px' : '640px',
    transform: `scale(${previewScale.value})`,
  }
})
const addons = getAddons()
const activeAddonId = ref('controls')
const previewBackgroundOptions = [
  { label: 'Light', value: '#f4f8fb' },
  { label: 'Dark', value: '#1a1f2b' },
  { label: 'Gray', value: '#d9dee7' },
]
const previewBackground = ref('#f4f8fb')

const previewError = ref(false)
let previewTimeout: number | undefined

function formatDefault(value: unknown) {
  if (value == null) {
    return '-'
  }

  if (typeof value === 'object') {
    return JSON.stringify(value)
  }

  return String(value)
}

function handlePreviewLoad() {
  window.clearTimeout(previewTimeout)

  if (previewReady.value) {
    previewError.value = false
    return
  }

  previewTimeout = window.setTimeout(() => {
    if (!previewReady.value) {
      previewError.value = true
    }
  }, 5000)
}

const previewKey = ref(0)

function retryPreview() {
  window.clearTimeout(previewTimeout)
  previewError.value = false
  previewReady.value = false
  previewKey.value += 1
}

function selectAddon(addonId: string) {
  activeAddonId.value = addonId
  const addon = getAddon(addonId)

if (addon?.targetId) {
  document
    .getElementById(addon.targetId)
    ?.scrollIntoView({ behavior: 'smooth' })
}
}

const previewThemeOptions = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
] as const

const previewTheme = ref<'light' | 'dark'>('light')

function sendPreviewTheme(theme: 'light' | 'dark') {
  const target = previewFrame.value?.contentWindow

  if (!target) {
    return
  }

  previewTheme.value = theme

  target.postMessage(
    {
      type: 'UPDATE_GLOBALS',
      theme,
    },
    previewOrigin,
  )
}

function sendPreviewBackground(background: string) {
  const target = previewFrame.value?.contentWindow

  if (!target) {
    return
  }

  previewBackground.value = background

  target.postMessage(
    {
      type: 'UPDATE_PREVIEW_STYLE',
      background,
    },
    previewOrigin,
  )
}

const sourceCopied = ref(false)

async function copySource() {
  if (!selectedStory.value?.source) {
    return
  }

  await navigator.clipboard.writeText(selectedStory.value.source)
  sourceCopied.value = true

  window.setTimeout(() => {
    sourceCopied.value = false
  }, 1500)
}

interface EventLog {
  id: number
  storyId: string
  eventName: string
  time: string
}

const eventLogs = ref<EventLog[]>([])

const searchQuery = ref('')
const selectedTag = ref('')

const docsGroup = ref('')

const docsStories = computed(() => {
  return stories.filter((story) => {
    const groupName = story.title.split('/').at(-1) ?? story.title
    return groupName === docsGroup.value
  })
})

const docsHtml = computed(() => {
  const docs = docsStories.value[0]?.docs ?? ''

  if (!docs) {
    return ''
  }

  return marked.parse(docs, { async: false })
})

function openStory(storyId: string) {
  docsGroup.value = ''
  selectedStoryId.value = storyId
}

const storyTags = computed(() => {
  return [...new Set(stories.flatMap((story) => story.tags ?? []))]
})

const filteredStories = computed(() => {
  const keyword = searchQuery.value.trim().toLowerCase()

  return stories.filter((story) => {
    const matchesKeyword =
      !keyword ||
      `${story.title} ${story.name}`.toLowerCase().includes(keyword)

    const matchesTag =
      !selectedTag.value || (story.tags ?? []).includes(selectedTag.value)

    return matchesKeyword && matchesTag
  })
})

const groupedStories = computed(() => {
  const groups = new Map<string, typeof stories>()

  for (const story of filteredStories.value) {
    const groupName = story.title.split('/').at(-1) ?? story.title
    const group = groups.get(groupName) ?? []

    group.push(story)
    groups.set(groupName, group)
  }

  return Array.from(groups, ([name, items]) => ({
    name,
    stories: items,
  }))
})

function isComponentEventMessage(
  value: unknown,
): value is ComponentEventMessage {
  return (
    typeof value === 'object' &&
    value !== null &&
    (value as { type?: unknown }).type === 'COMPONENT_EVENT'
  )
}

function handlePreviewMessage(event: MessageEvent<unknown>) {
  if (event.origin !== previewOrigin) {
  return
}
  if (isComponentEventMessage(event.data)) {
    eventLogs.value.unshift({
      id: Date.now(),
      storyId: event.data.storyId,
      eventName: event.data.eventName,
      time: new Date().toLocaleTimeString(),
    })

    eventLogs.value = eventLogs.value.slice(0, 20)
    return
  }

  if (
    typeof event.data !== 'object' ||
    event.data === null ||
    (event.data as { type?: unknown }).type !== 'PREVIEW_READY'
  ) {
    return
  }

  previewReady.value = true
  previewError.value = false
  window.clearTimeout(previewTimeout)
  sendPreviewBackground(previewBackground.value)
  sendPreviewTheme(previewTheme.value)
  sendArgsToPreview()
}

const previewSrc = import.meta.env.DEV
  ? 'http://localhost:5175'
  : '/preview/'

const previewOrigin = import.meta.env.DEV
  ? new URL(previewSrc).origin
  : window.location.origin
const previewFrame = ref<HTMLIFrameElement | null>(null)
  const storyFromUrl = new URLSearchParams(window.location.search).get('story')
const initialStory = stories.find((story) => story.id === storyFromUrl)

const selectedStoryId = ref(
  initialStory?.id ?? stories[0]?.id ?? '',
)

const selectedStory = computed(() => {
  return stories.find((story) => story.id === selectedStoryId.value)
})

const renderedDocs = computed(() => {
  const docs = selectedStory.value?.docs ?? ''

  if (!docs) {
    return ''
  }

  return marked.parse(docs, {
    async: false,
  })
})

function resetStoryArgs() {
  if (!selectedStory.value) {
    return
  }

  localStorage.removeItem(
    getArgsStorageKey(selectedStory.value.id),
  )

  storyArgs.value = { ...selectedStory.value.args }
}

function getArgsStorageKey(storyId: string) {
  return `storybook-platform:args:${storyId}`
}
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
    args: JSON.parse(JSON.stringify(storyArgs.value)),
  }
  target.postMessage(message, previewOrigin)
}
onMounted(() => {
  window.addEventListener('message', handlePreviewMessage)
})

onUnmounted(() => {
  window.clearTimeout(previewTimeout)
  window.removeEventListener('message', handlePreviewMessage)
})
watch(
  selectedStory,
  (story) => {
    eventLogs.value = []
    const savedArgs = story
  ? localStorage.getItem(getArgsStorageKey(story.id))
  : null

storyArgs.value = story
  ? {
      ...story.args,
      ...(savedArgs ? JSON.parse(savedArgs) : {}),
    }
  : {}
    const background = story?.parameters?.background

    if (typeof background === 'string') {
      previewBackground.value = background

      if (previewReady.value) {
        sendPreviewBackground(background)
        sendPreviewTheme(previewTheme.value)
      }
    }
    nextTick(sendArgsToPreview)
  },
  { immediate: true },
)

watch(
  storyArgs,
  (args) => {
    sendArgsToPreview()

    if (selectedStory.value) {
      localStorage.setItem(
        getArgsStorageKey(selectedStory.value.id),
        JSON.stringify(args),
      )
    }
  },
  { deep: true },
)
watch(selectedStoryId, (storyId) => {
  const url = new URL(window.location.href)

  if (storyId) {
    url.searchParams.set('story', storyId)
  }

  window.history.replaceState(null, '', url)
})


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
        <input v-model="searchQuery" class="search" placeholder="搜索组件" />
        <div class="tag-filters">
  <button
    type="button"
    :class="{ active: selectedTag === '' }"
    @click="selectedTag = ''"
  >
    All
  </button>
  <button
    v-for="tag in storyTags"
    :key="tag"
    type="button"
    :class="{ active: selectedTag === tag }"
    @click="selectedTag = tag"
  >
    {{ tag }}
  </button>
</div>

        <p class="section-title">COMPONENTS</p>

        <div
  v-for="group in groupedStories"
  :key="group.name"
  class="story-group"
>
<button
  type="button"
  class="group-title"
  @click="docsGroup = group.name"
>
  {{ group.name }}
</button>

  <button
    v-for="story in group.stories"
    :key="story.id"
    class="story-item"
    :class="{ active: selectedStoryId === story.id }"
    @click="openStory(story.id)"
  >
    {{ story.name }}
  </button>
</div>
<section class="addons-panel">
  <p class="section-title">ADDONS</p>

  <button
  v-for="addon in addons"
  :key="addon.id"
  type="button"
  class="addon-item"
  :class="{ active: activeAddonId === addon.id }"
  @click="selectAddon(addon.id)"
>
  {{ addon.title }}
</button>
</section>
      </aside>
      <main class="content" v-if="docsGroup && docsStories.length">
  <p class="breadcrumb">Components/{{ docsGroup }}</p>
  <h2>{{ docsGroup }}</h2>

  <article v-if="docsHtml" class="docs-content" v-html="docsHtml" />

  <div class="docs-story-list">
    <button
      v-for="story in docsStories"
      :key="story.id"
      type="button"
      @click="openStory(story.id)"
    >
      {{ story.name }}
    </button>
  </div>
</main>

<main class="content" v-else-if="selectedStory">
        <p class="breadcrumb">{{ selectedStory.title }}</p>
        <h2>{{ selectedStory.name }}</h2>

        <section class="preview-layout">
          <section class="preview-card">
            <div class="preview-title">Preview</div>
            <div class="preview-toolbar">
  <button
    v-for="scale in [0.75, 1, 1.25, 1.5]"
    :key="scale"
    type="button"
    :class="{ active: previewScale === scale }"
    @click="previewScale = scale"
  >
    {{ Math.round(scale * 100) }}%
  </button>
</div>
            <div class="viewport-toolbar">
  <button
    v-for="option in previewViewportOptions"
    :key="option.id"
    type="button"
    :class="{ active: previewViewport === option.id }"
    @click="previewViewport = option.id"
  >
    {{ option.label }}
  </button>

  <button
    v-for="option in previewThemeOptions"
    :key="option.id"
    type="button"
    :class="{ active: previewTheme === option.id }"
    @click="sendPreviewTheme(option.id)"
  >
    {{ option.label }}
  </button>
</div>
            <div class="background-toolbar">
  <button
    v-for="option in previewBackgroundOptions"
    :key="option.value"
    type="button"
    :class="{ active: previewBackground === option.value }"
    @click="sendPreviewBackground(option.value)"
  >
    {{ option.label }}
  </button>
</div>

            <div class="preview-area">
              <div v-if="previewError" class="preview-error">
  <span>Preview 连接失败，请检查 Preview 服务。</span>

  <button type="button" @click="retryPreview">
    Retry
  </button>
</div>
              <div v-if="!previewReady && !previewError" class="preview-loading">
  Loading preview...
</div>
              <iframe :key="previewKey" ref="previewFrame" class="preview-frame" :style="previewFrameStyle" :src="previewSrc" title="Component preview"
                @load="handlePreviewLoad" />
            </div>
          </section>

          <aside  v-show="activeAddonId === 'controls'" class="controls-column" id="controls-panel">
  <button
    type="button"
    class="reset-args-button"
    @click="resetStoryArgs"
  >
    Reset saved values
  </button>

  <ControlsPanel
    v-model="storyArgs"
    :arg-types="selectedStory.argTypes"
  />
</aside>
        </section>
        <section v-show="activeAddonId === 'events'" id="events-panel" class="events-panel">
          <div class="events-header">
            <span>Events</span>
            <button v-if="eventLogs.length" class="clear-events" @click="eventLogs = []">
              Clear
            </button>
          </div>

          <p v-if="!eventLogs.length" class="empty-events">
            点击组件后，事件会显示在这里
          </p>

          <div v-for="event in eventLogs" :key="event.id" class="event-row">
            <code>{{ event.eventName }}</code>
            <span>{{ event.time }}</span>
          </div>
        </section>
        <section
         v-show="activeAddonId === 'docs'"
         id="docs-panel"
  v-if="renderedDocs"
  class="docs-card"
>
<div class="docs-header source-header">
  <span>Source</span>

  <button type="button" @click="copySource">
    {{ sourceCopied ? 'Copied' : 'Copy' }}
  </button>
</div>

  <article
    class="docs-content"
    v-html="renderedDocs"
  />
</section>
<section
  v-if="Object.keys(selectedStory.argTypes).length"
  class="docs-card"
>
  <div class="docs-header">Props</div>

  <div class="props-table">
    <div class="props-row props-header">
      <span>Name</span>
      <span>Control</span>
      <span>Default</span>
      <span>Description</span>
    </div>

    <div
      v-for="(config, name) in selectedStory.argTypes"
      :key="name"
      class="props-row"
    >
      <code>{{ name }}</code>
      <span>{{ config.control }}</span>
      <span>{{ formatDefault(selectedStory.args[name]) }}</span>
      <span>{{ config.description || '-' }}</span>
    </div>
  </div>
</section>
<section
  v-if="selectedStory.source"
  class="docs-card source-card"
>
  <div class="docs-header">Source</div>

  <pre class="source-code"><code>{{ selectedStory.source }}</code></pre>
</section>
      </main>

      <main class="content" v-else>
        <h2>No stories found</h2>
      </main>
    </div>
  </div>
</template>
