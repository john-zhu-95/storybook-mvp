<script setup lang="ts">
import { ref } from 'vue'
import Button from './components/Button.vue'

const selectedStory = ref('Button / Default')

const stories = ['Button / Default', 'Button / Primary']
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
          :key="story"
          class="story-item"
          :class="{ active: selectedStory === story }"
          @click="selectedStory = story"
        >
          ◇ {{ story }}
        </button>
      </aside>

      <main class="content">
        <p class="breadcrumb">Components / Button</p>
        <h2>{{ selectedStory }}</h2>

        <section class="preview-card">
          <div class="preview-title">Preview</div>

          <div class="preview-area">
            <Button
  :label="selectedStory.includes('Primary') ? 'Primary button' : 'Default button'"
  :primary="selectedStory.includes('Primary')"
/>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>