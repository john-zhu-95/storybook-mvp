<script setup lang="ts">
import { computed, ref,watch } from 'vue'
import ControlsPanel from './components/ControlsPanel.vue'
import { stories } from './stories/registry'

const selectedStoryId = ref(stories[0]?.id ?? '')

const selectedStory = computed(() => {
  return stories.find((story) => story.id === selectedStoryId.value)
})

const storyArgs = ref<Record<string, unknown>>({})

watch(
  selectedStory,
  (story) => {
    storyArgs.value = story ? { ...story.args } : {}
  },
  { immediate: true },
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
        <input class="search" placeholder="搜索组件" />

        <p class="section-title">COMPONENTS</p>

        <button
          v-for="story in stories"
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
      <component
        :is="selectedStory.component"
        v-bind="storyArgs"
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