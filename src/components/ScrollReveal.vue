<template>
  <div ref="el" class="reveal" :class="[delay && `reveal-delay-${delay}`, { visible: isVisible }]">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = withDefaults(defineProps<{
  delay?: number
  threshold?: number
}>(), {
  threshold: 0.15,
})

const el = ref<HTMLElement>()
const isVisible = ref(false)
let observer: IntersectionObserver

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        isVisible.value = true
        observer.unobserve(entry.target)
      }
    },
    { threshold: props.threshold }
  )
  if (el.value) observer.observe(el.value)
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>
