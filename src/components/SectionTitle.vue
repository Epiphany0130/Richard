<template>
  <div class="section-title" :class="{ 'section-title--dark': dark }">
    <span class="section-title__label">{{ label }}</span>
    <h2 class="section-title__text">
      <slot />
    </h2>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  label: string
  dark?: boolean
}>(), {
  dark: false,
})
</script>

<style scoped>
.section-title {
  text-align: center;
  margin-bottom: 64px;
}

.section-title__label {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 500;
  color: var(--color-accent);
  text-transform: uppercase;
  letter-spacing: 3px;
  margin-bottom: 16px;
}

.section-title__text {
  font-family: var(--font-heading);
  font-size: clamp(28px, 5vw, 42px);
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.2;
}

.section-title--dark .section-title__label {
  color: var(--color-accent-light);
}

.section-title--dark .section-title__text {
  color: var(--text-on-dark);
}
</style>
