<template>
  <button
    class="terminal-btn"
    :class="{ 'terminal-btn--active': active }"
    @click="$emit('toggle')"
    :title="active ? 'Close Terminal' : 'Open Terminal'"
    aria-label="Toggle terminal"
  >
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  </button>
</template>

<script setup lang="ts">
defineProps<{ active: boolean }>()
defineEmits<{ toggle: [] }>()
</script>

<style scoped>
.terminal-btn {
  position: fixed;
  bottom: 28px;
  right: 28px;
  z-index: 9998;
  width: 52px;
  height: 52px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(12, 12, 14, 0.9);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: #a1a1aa;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    transform var(--duration-normal) var(--ease-spring),
    color var(--duration-fast),
    border-color var(--duration-fast),
    box-shadow var(--duration-normal);
  box-shadow:
    0 4px 24px rgba(0, 0, 0, 0.4),
    0 0 40px rgba(37, 99, 235, 0.05);
  animation: terminal-btn-breathe 3s ease-in-out infinite;
}

.terminal-btn:hover {
  transform: scale(1.08);
  color: #fafafa;
  border-color: rgba(37, 99, 235, 0.3);
  box-shadow:
    0 4px 24px rgba(0, 0, 0, 0.4),
    0 0 40px rgba(37, 99, 235, 0.15);
}

.terminal-btn:active {
  transform: scale(0.96);
}

.terminal-btn--active {
  color: #fafafa;
  border-color: rgba(37, 99, 235, 0.4);
  animation: none;
  box-shadow:
    0 4px 24px rgba(0, 0, 0, 0.4),
    0 0 60px rgba(37, 99, 235, 0.2);
}

@keyframes terminal-btn-breathe {
  0%, 100% {
    box-shadow:
      0 4px 24px rgba(0, 0, 0, 0.4),
      0 0 30px rgba(37, 99, 235, 0.04);
  }
  50% {
    box-shadow:
      0 4px 24px rgba(0, 0, 0, 0.4),
      0 0 50px rgba(37, 99, 235, 0.12);
  }
}

@media (max-width: 768px) {
  .terminal-btn {
    bottom: 20px;
    right: 20px;
    width: 48px;
    height: 48px;
    border-radius: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .terminal-btn {
    animation: none;
  }
}
</style>
