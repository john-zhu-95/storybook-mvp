<script setup lang="ts">
import { Button } from '@storybook-platform/demo-components'
import type { UpdateArgsMessage } from '@storybook-platform/core'
import { onMounted, onUnmounted, reactive } from 'vue'

const args = reactive({
  label: 'Preview button',
  primary: false,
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
function handleMessage(event: MessageEvent) {
  if (!isUpdateArgsMessage(event.data)) {
    return
  }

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

    <Button v-bind="args" />
  </main>
</template>
