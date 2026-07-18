<script setup lang="ts">
import Eye from './Eye.vue'

interface Props {
  size?: number
  dark?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 40,
  dark: false
})
</script>

<template>
  <div class="eyes">
    <Eye :is-right-eye="false" :size="size" :dark="dark" />
    <Eye :is-right-eye="true" :size="size" :dark="dark" />
  </div>
</template>

<style scoped>
.eyes {
  display: flex;
  flex-direction: row;
  gap: 6px;
  align-items: center;
  justify-content: center;
}
</style>
