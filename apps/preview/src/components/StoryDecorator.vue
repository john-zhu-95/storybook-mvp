<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{
  decorators: Component[]
}>()
</script>

<template>
  <component v-if="decorators.length" :is="decorators[0]">
    <StoryDecorator :decorators="decorators.slice(1)">
      <slot />
    </StoryDecorator>
  </component>
  <slot v-else />
</template>