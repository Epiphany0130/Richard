<template>
  <section id="tools" class="tools section-light">
    <div class="tools__inner">
      <ScrollReveal>
        <SectionTitle label="Projects">AI Tools & Projects</SectionTitle>
      </ScrollReveal>

      <div class="tools__grid">
        <ScrollReveal
          v-for="(tool, i) in visibleTools"
          :key="tool.name"
          :delay="(i % 4) + 1"
        >
          <div class="tool-card">
            <div class="tool-card__header">
              <div class="tool-card__icon">
                <component :is="iconMap[tool.icon]" />
              </div>
              <div class="tool-card__links">
                <a :href="tool.github" target="_blank" rel="noopener" class="tool-card__link" title="GitHub">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
                <a :href="tool.docs" target="_blank" rel="noopener" class="tool-card__link" title="Docs">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </a>
              </div>
            </div>

            <h3 class="tool-card__name">{{ tool.name }}</h3>
            <p class="tool-card__desc">{{ tool.description }}</p>

            <div class="tool-card__tags">
              <span v-for="tag in tool.tags" :key="tag" class="tool-card__tag">
                {{ tag }}
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <div v-if="tools.length > maxVisible" class="tools__more">
        <router-link to="/tools" class="tools__more-btn">
          View All Projects
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { h, ref, computed, onMounted } from 'vue'
import ScrollReveal from '../components/ScrollReveal.vue'
import SectionTitle from '../components/SectionTitle.vue'

interface Tool {
  name: string
  description: string
  github: string
  docs: string
  tags: string[]
  icon: string
}

const maxVisible = 4
const tools = ref<Tool[]>([])

const visibleTools = computed(() => tools.value.slice(0, maxVisible))

onMounted(async () => {
  const res = await fetch('/tools.json')
  tools.value = await res.json()
})

const IconTerminal = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, [
  h('polyline', { points: '4 17 10 11 4 5' }),
  h('line', { x1: 12, y1: 19, x2: 20, y2: 19 }),
])

const IconSearch = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, [
  h('circle', { cx: 11, cy: 11, r: 8 }),
  h('line', { x1: 21, y1: 21, x2: 16.65, y2: 16.65 }),
])

const IconFileText = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, [
  h('path', { d: 'M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z' }),
  h('polyline', { points: '14 2 14 8 20 8' }),
  h('line', { x1: 16, y1: 13, x2: 8, y2: 13 }),
  h('line', { x1: 16, y1: 17, x2: 8, y2: 17 }),
])

const IconGitPullRequest = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, [
  h('circle', { cx: 18, cy: 18, r: 3 }),
  h('circle', { cx: 6, cy: 6, r: 3 }),
  h('path', { d: 'M13 6h3a2 2 0 0 1 2 2v7' }),
  h('line', { x1: 6, y1: 9, x2: 6, y2: 21 }),
])

const iconMap: Record<string, any> = {
  terminal: IconTerminal,
  search: IconSearch,
  'file-text': IconFileText,
  'git-pull-request': IconGitPullRequest,
}
</script>

<style scoped>
.tools {
  padding: var(--space-4xl) 24px;
}

.tools__inner {
  max-width: 1000px;
  margin: 0 auto;
}

.tools__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.tool-card {
  background: var(--bg-primary);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 220px;
  transition: all var(--duration-normal) var(--ease-out);
}

.tool-card:hover {
  border-color: var(--text-muted);
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
}

.tool-card__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.tool-card__icon {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  background: rgba(37, 99, 235, 0.06);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-accent);
}

.tool-card__links {
  display: flex;
  gap: 8px;
}

.tool-card__link {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  transition: all var(--duration-fast) var(--ease-out);
}

.tool-card__link:hover {
  color: var(--text-primary);
  background: rgba(0, 0, 0, 0.04);
}

.tool-card__name {
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 600;
}

.tool-card__desc {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.7;
  flex: 1;
}

.tool-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tool-card__tag {
  font-family: var(--font-mono);
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 100px;
  background: var(--bg-primary);
  border: 1px solid var(--border-light);
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .tools__grid {
    grid-template-columns: 1fr;
  }
}

.tools__more {
  display: flex;
  justify-content: center;
  margin-top: 32px;
}

.tools__more-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-accent);
  text-decoration: none;
  padding: 10px 24px;
  border: 1px solid var(--color-accent);
  border-radius: 100px;
  transition: all var(--duration-fast) var(--ease-out);
}

.tools__more-btn:hover {
  background: var(--color-accent);
  color: white;
}
</style>
