<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'
import type { Component } from 'vue'
import type { UpdateArgsMessage } from '@storybook-platform/core'
import { Button } from '@storybook-platform/demo-components'

const storyId = ref('components/button--default')

const args = reactive<Record<string, unknown>>({
  label: 'Preview button',
  primary: false,
  size: 'medium',
})

const storyComponents: Record<string, Component> = {
  'components/button--default': Button,
  'components/button--primary': Button,
}

const currentComponent = computed(() => {
  return storyComponents[storyId.value]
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

function handleMessage(event: MessageEvent<unknown>) {
  if (!isUpdateArgsMessage(event.data)) {
    return
  }

  storyId.value = event.data.storyId
  Object.assign(args, event.data.args)
}

onMounted(() => {
  window.addEventListener('message', handleMessage)
})

onUnmounted(() => {
  window.removeEventListener('message', handleMessage)
})
</script>

<template>
  <main class="preview-runtime">
    <p class="runtime-label">PREVIEW RUNTIME</p>

    <component
      v-if="currentComponent"
      :is="currentComponent"
      v-bind="args"
    />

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