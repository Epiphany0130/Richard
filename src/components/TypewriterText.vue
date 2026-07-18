<template>
  <span class="typewriter">
    <span class="text">{{ displayed }}</span>
    <span class="cursor">|</span>
  </span>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = withDefaults(defineProps<{
  texts: string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseDuration?: number
}>(), {
  typingSpeed: 80,
  deletingSpeed: 40,
  pauseDuration: 2000,
})

const displayed = ref('')
let textIndex = 0
let charIndex = 0
let isDeleting = false
let timeout: ReturnType<typeof setTimeout>

function type() {
  const current = props.texts[textIndex]

  if (!isDeleting) {
    displayed.value = current.substring(0, charIndex + 1)
    charIndex++

    if (charIndex === current.length) {
      isDeleting = true
      timeout = setTimeout(type, props.pauseDuration)
      return
    }
    timeout = setTimeout(type, props.typingSpeed)
  } else {
    displayed.value = current.substring(0, charIndex - 1)
    charIndex--

    if (charIndex === 0) {
      isDeleting = false
      textIndex = (textIndex + 1) % props.texts.length
      timeout = setTimeout(type, 500)
      return
    }
    timeout = setTimeout(type, props.deletingSpeed)
  }
}

onMounted(() => {
  type()
})

onUnmounted(() => {
  clearTimeout(timeout)
})
</script>

<style scoped>
.typewriter {
  display: inline-flex;
  align-items: center;
}

.text {
  color: var(--color-accent);
}

.cursor {
  color: var(--color-accent);
  animation: typing-cursor 0.8s step-end infinite;
  font-weight: 300;
  margin-left: 2px;
}
</style>
