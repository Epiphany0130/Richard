<template>
  <span class="skill-tag" :class="{ 'skill-tag--dark': dark }" :style="{ '--tag-color': color }">
    {{ label }}
  </span>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  label: string
  color?: string
  dark?: boolean
}>(), {
  color: '#2563EB',
  dark: false,
})
</script>

<style scoped>
.skill-tag {
  display: inline-flex;
  align-items: center;
  padding: 5px 14px;
  border-radius: 100px;
  font-size: 13px;
  font-family: var(--font-mono);
  font-weight: 500;
  color: var(--tag-color);
  background: color-mix(in srgb, var(--tag-color) 8%, #fff);
  border: 1px solid color-mix(in srgb, var(--tag-color) 15%, #E4E4E7);
  transition: transform var(--duration-fast) var(--ease-out),
              box-shadow var(--duration-fast) var(--ease-out);
  cursor: default;
}

.skill-tag:hover {
  transform: scale(1.05);
  box-shadow: 0 2px 12px color-mix(in srgb, var(--tag-color) 20%, transparent);
}

.skill-tag--dark {
  background: color-mix(in srgb, var(--tag-color) 12%, transparent);
  border-color: color-mix(in srgb, var(--tag-color) 20%, #27272A);
}

.skill-tag--dark:hover {
  box-shadow: 0 2px 16px color-mix(in srgb, var(--tag-color) 25%, transparent);
}
</style>
