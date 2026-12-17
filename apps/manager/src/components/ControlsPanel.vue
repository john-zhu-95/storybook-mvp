<script setup lang="ts">
import type { ArgType } from '@storybook-platform/core'

const props = defineProps<{
  argTypes: Record<string, ArgType>
  modelValue: Record<string, unknown>
}>()

const emit = defineEmits<{
  'update:modelValue': [Record<string, unknown>]
}>()

function updateValue(name: string, value: unknown) {
  emit('update:modelValue', {
    ...props.modelValue,
    [name]: value,
  })
}

function handleInput(name: string, config: ArgType, event: Event) {
  const target = event.target as HTMLInputElement
  const value = config.control === 'number' || config.control === 'range'
    ? Number(target.value)
    : target.value

  updateValue(name, value)
}

function handleCheckbox(name: string, event: Event) {
  const target = event.target as HTMLInputElement
  updateValue(name, target.checked)
}

function isChecked(name: string, option: string) {
  const value = props.modelValue[name]
  return Array.isArray(value) && value.includes(option)
}

function toggleCheck(name: string, option: string, event: Event) {
  const target = event.target as HTMLInputElement
  const current = Array.isArray(props.modelValue[name])
    ? [...props.modelValue[name]]
    : []
  const next = target.checked
    ? [...current, option]
    : current.filter((item) => item !== option)

  updateValue(name, next)
}

function formatObject(value: unknown) {
  return JSON.stringify(value ?? {}, null, 2)
}

function updateObject(name: string, event: Event) {
  const target = event.target as HTMLTextAreaElement

  try {
    updateValue(name, JSON.parse(target.value))
  } catch {
    target.value = formatObject(props.modelValue[name])
  }
}
</script>

<template>
  <aside class="controls-panel">
    <div class="controls-header">Controls</div>

    <div
      v-for="(config, name) in argTypes"
      :key="name"
      class="control-field"
    >
    <label :for="`control-${name}`">{{ name }}</label>

<p v-if="config.description" class="control-description">
  {{ config.description }}
</p>

      <input
        v-if="config.control === 'text' || config.control === 'number' || config.control === 'color' || config.control === 'date'"
        :id="`control-${name}`"
        :type="config.control === 'number' ? 'number' : config.control"
        :value="modelValue[name]"
        @input="handleInput(name, config, $event)"
      />

      <input
        v-else-if="config.control === 'boolean'"
        :id="`control-${name}`"
        type="checkbox"
        :checked="Boolean(modelValue[name])"
        @change="handleCheckbox(name, $event)"
      />

      <select
        v-else-if="config.control === 'select'"
        :id="`control-${name}`"
        :value="modelValue[name]"
        @change="handleInput(name, config, $event)"
      >
        <option
          v-for="option in config.options"
          :key="option"
          :value="option"
        >
          {{ option }}
        </option>
      </select>
      <div v-else-if="config.control === 'radio'" class="radio-group">
  <label
    v-for="option in config.options"
    :key="option"
    class="radio-option"
  >
    <input
      type="radio"
      :name="`control-${name}`"
      :value="option"
      :checked="modelValue[name] === option"
      @change="updateValue(name, option)"
    />
    {{ option }}
  </label>
</div>
<div v-else-if="config.control === 'range'" class="range-field">
  <input
    :id="`control-${name}`"
    type="range"
    :min="config.min"
    :max="config.max"
    :step="config.step"
    :value="modelValue[name]"
    @input="handleInput(name, config, $event)"
  />
  <span>{{ modelValue[name] }}</span>
</div>
<div v-else-if="config.control === 'check'" class="check-group">
  <label
    v-for="option in config.options"
    :key="option"
    class="check-option"
  >
    <input
      type="checkbox"
      :checked="isChecked(name, option)"
      @change="toggleCheck(name, option, $event)"
    />
    {{ option }}
  </label>
</div>
<textarea
  v-else-if="config.control === 'object'"
  :id="`control-${name}`"
  :value="formatObject(modelValue[name])"
  @change="updateObject(name, $event)"
/>
    </div>
  </aside>
</template>

<style scoped>
.controls-panel {
  width: 260px;
  border: 1px solid #263243;
  border-radius: 10px;
  background: #111923;
}

.controls-header {
  padding: 14px 16px;
  border-bottom: 1px solid #263243;
  font-size: 13px;
  font-weight: 700;
}

.control-field {
  display: grid;
  gap: 7px;
  padding: 14px 16px;
  border-bottom: 1px solid #202b39;
}

.control-field:last-child {
  border-bottom: 0;
}

.control-field label {
  color: #9baabd;
  font-size: 12px;
}

.control-field input:not([type='checkbox']):not([type='radio']):not([type='range']),
.control-field select {
  width: 100%;
  padding: 8px 9px;
  border: 1px solid #304055;
  border-radius: 6px;
  outline: none;
  color: #e7edf5;
  background: #0d131c;
}

.control-field input[type='checkbox'] {
  width: 16px;
  height: 16px;
}
.control-field input[type='radio'] {
  width: 16px;
  height: 16px;
}

.radio-group {
  display: grid;
  gap: 6px;
}

.radio-option {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}

.check-group {
  display: grid;
  gap: 6px;
}

.check-option {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}
.range-field {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px;
  align-items: center;
}

.range-field input {
  width: 100%;
}

.range-field span {
  color: #c5d4e8;
  font-size: 12px;
}

.control-field textarea {
  width: 100%;
  min-height: 88px;
  padding: 8px 9px;
  border: 1px solid #304055;
  border-radius: 6px;
  outline: none;
  color: #e7edf5;
  background: #0d131c;
  resize: vertical;
}
</style>