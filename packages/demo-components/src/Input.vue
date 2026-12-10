<script setup lang="ts">
const emit = defineEmits<{
  input: [event: Event]
}>()
withDefaults(
  defineProps<{
    modelValue?: string
    placeholder?: string
    disabled?: boolean
  }>(),
  {
    modelValue: '',
    placeholder: '请输入内容',
    disabled: false,
  },
)
</script>

<template>
  <input
    class="input"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    @input="emit('input', $event)"
  />
</template>

<style scoped>
.input {
  width: 240px;
  padding: 10px 12px;
  border: 1px solid #b9c5d1;
  border-radius: 7px;
  outline: none;
  color: #17212b;
  background: #ffffff;
  font-size: 14px;
}

.input:focus {
  border-color: #4db99e;
  box-shadow: 0 0 0 3px rgba(77, 185, 158, 0.18);
}

.input:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}
</style>