<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

interface Props {
  isRightEye?: boolean
  size?: number
  dark?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isRightEye: false,
  size: 40,
  dark: false
})

const eyeRef = ref<HTMLElement | null>(null)
const pupilPosition = ref({ x: 0, y: 0 })

const defaultPosition = props.isRightEye
  ? { x: 119.032 - 102, y: 117.787 - 102 }
  : { x: 74.8272 - 102, y: 78.3184 - 102 }

const scaledDefaultPosition = {
  x: (defaultPosition.x / 204) * props.size,
  y: (defaultPosition.y / 204) * props.size
}

onMounted(() => {
  pupilPosition.value = { ...scaledDefaultPosition }
  window.addEventListener('mousemove', handleMouseMove)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove)
})

const handleMouseMove = (e: MouseEvent) => {
  if (!eyeRef.value) return

  const eye = eyeRef.value
  const eyeRect = eye.getBoundingClientRect()
  const eyeCenterX = eyeRect.left + eyeRect.width / 2
  const eyeCenterY = eyeRect.top + eyeRect.height / 2

  const dx = e.clientX - eyeCenterX
  const dy = e.clientY - eyeCenterY
  const distance = Math.sqrt(dx * dx + dy * dy)

  const eyeRadius = eyeRect.width / 2
  const pupilRadius = (props.size * 76) / 204 / 2
  const maxMovement = eyeRadius - pupilRadius - 5

  if (distance < 1) {
    pupilPosition.value = { ...scaledDefaultPosition }
    return
  }

  let nx = dx / distance
  let ny = dy / distance

  let moveX = Math.min(distance, maxMovement) * nx
  let moveY = Math.min(distance, maxMovement) * ny

  moveX += scaledDefaultPosition.x
  moveY += scaledDefaultPosition.y

  const totalDistance = Math.sqrt(
    Math.pow(moveX - scaledDefaultPosition.x, 2) +
    Math.pow(moveY - scaledDefaultPosition.y, 2)
  )

  if (totalDistance > maxMovement) {
    const scale = maxMovement / totalDistance
    moveX = scaledDefaultPosition.x + (moveX - scaledDefaultPosition.x) * scale
    moveY = scaledDefaultPosition.y + (moveY - scaledDefaultPosition.y) * scale
  }

  pupilPosition.value = { x: moveX, y: moveY }
}
</script>

<template>
  <div
    ref="eyeRef"
    class="eye"
    :class="{ 'eye--dark': dark }"
    :style="{ width: `${size}px`, height: `${size}px` }"
  >
    <div
      class="eye__pupil"
      :style="{
        width: `${(size * 76) / 204}px`,
        height: `${(size * 76) / 204}px`,
        transform: `translate(-50%, -50%) translate(${pupilPosition.x}px, ${pupilPosition.y}px)`
      }"
    />
  </div>
</template>

<style scoped>
.eye {
  position: relative;
  flex-shrink: 0;
  border-radius: 50%;
  overflow: hidden;
  background: #D4D4D8;
}

.eye--dark {
  background: #fbf0dc;
}

.eye__pupil {
  position: absolute;
  top: 50%;
  left: 50%;
  border-radius: 50%;
  background: #000;
}
</style>
