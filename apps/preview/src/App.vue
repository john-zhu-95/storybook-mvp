<script setup lang="ts">
import { Button } from '@storybook-platform/demo-components'
import { onMounted, onUnmounted, reactive } from 'vue'

const args = reactive({
  label: 'Preview button',
  primary: false,
})

function handleMessage(event: MessageEvent) {
  if (event.data?.type !== 'UPDATE_ARGS') {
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
