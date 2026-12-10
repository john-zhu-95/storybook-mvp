<script setup lang="ts">
const emit = defineEmits<{
  click: [event: MouseEvent]
}>()
withDefaults(
  defineProps<{
    label?: string
    primary?: boolean
    size?: 'small' | 'medium' | 'large'
  }>(),
  {
    label: '按钮',
    primary: false,
    size: 'medium',
  },
)
</script>

<template>
  <button
    class="button"
    :class="[`button-${size}`, { primary }]"
    @click="emit('click', $event)"
  >
    {{ label }}
  </button>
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
</style>