<script setup lang="ts">
const emit = defineEmits<{
  click: [event: MouseEvent]
}>()
withDefaults(
  defineProps<{
    label?: string
    primary?: boolean
    size?: 'small' | 'medium' | 'large'
    width?: number
    scheduled?: string
    tags?: string[]
    meta?:{
      owner?: string
    }
  }>(),
  {
    label: '按钮',
    primary: false,
    size: 'medium',
    width: 120,
    scheduled: '',
    tags: () => [],
    meta: () => ({owner: 'design' }),
  },
)
</script>

<template>
  <button
    class="button"
    :class="[`button-${size}`, { primary }]"
    :style="{ width: `${width}px` }"
    @click="emit('click', $event)"
  >
    {{ label }}
  </button>
  <span v-if="scheduled" class="button-date">{{ scheduled }}</span>
  <span v-if="tags.length" class="button-tags">{{ tags.join(' / ') }}</span>
  <span v-if="meta?.owner" class="button-meta">{{ meta.owner }}</span>
</template>

<style scoped>
.button {
  border: 0;
  border-radius: 7px;
  color: #071713;
  background: #d8e1e8;
  font-weight: 700;
  cursor: pointer;
}

.button-small {
  padding: 7px 12px;
  font-size: 12px;
}

.button-medium {
  padding: 11px 18px;
  font-size: 14px;
}

.button-large {
  padding: 14px 24px;
  font-size: 16px;
}

.button.primary {
  color: #071713;
  background: #75e0c2;
}

.button-date {
  display: block;
  font-size: 11px;
  font-weight: 500;
}
.button-tags{
  display: block;
  font-size: 11px;
  font-weight: 500;
}
.button-meta{
  display: block;
  font-size: 11px;
  font-weight: 500;
}
</style>