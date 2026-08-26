<template>
  <div class="app">
    <nav class="nav" :class="{ 'nav--scrolled': isScrolled }">
      <a href="#hero" class="nav__logo">
        <span class="nav__logo-bracket">&lt;</span>
        R
        <span class="nav__logo-bracket">/&gt;</span>
      </a>
      <div class="nav__links">
        <a v-for="link in navLinks" :key="link.href" :href="link.href" class="nav__link">
          {{ link.label }}
        </a>
      </div>
    </nav>

    <main>
      <router-view v-if="$route.path !== '/'" />
      <template v-else>
        <HeroSection />
        <AboutSection />
        <ToolsSection />
        <ContactSection />
      </template>
    </main>

    <TerminalButton :active="showTerminal" @toggle="showTerminal = !showTerminal" />
    <Terminal :visible="showTerminal" @close="showTerminal = false" />

    <footer class="footer">
      <p class="footer__text">
        Built with Vue 3 &amp; lots of
        <span class="footer__heart">&#9829;</span>
      </p>
      <p class="footer__copy">&copy; {{ currentYear }} 煜奇同学 · Vibe Coding</p>
      <p class="footer__icp">
        <a
          class="footer__icp-link"
          href="https://beian.mps.gov.cn/#/query/webSearch?code=11010102000001"
          target="_blank"
          rel="noopener noreferrer"
        >鲁公网安备37070002001228号</a>
        <span class="footer__icp-sep"></span>
        <a
          class="footer__icp-link"
          href="https://beian.miit.gov.cn/#/Integrated/index"
          target="_blank"
          rel="noopener noreferrer"
        >鲁ICP备2026039138号-1</a>
      </p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import HeroSection from './views/HeroSection.vue'
import AboutSection from './views/AboutSection.vue'
import ToolsSection from './views/ToolsSection.vue'
import ContactSection from './views/ContactSection.vue'
import Terminal from './components/Terminal.vue'
import TerminalButton from './components/TerminalButton.vue'

const currentYear = computed(() => new Date().getFullYear())
const isScrolled = ref(false)
const showTerminal = ref(false)

const navLinks = [
  { label: 'About', href: '#xqabout' },
  { label: 'Projects', href: '#tools' },
  { label: 'Contact', href: '#contact' },
]

function onScroll() {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.app {
  position: relative;
  min-height: 100vh;
}

.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: var(--z-nav);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 40px;
  transition: all var(--duration-normal) var(--ease-out);
}

.nav--scrolled {
  background: rgba(250, 250, 250, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-light);
  padding: 14px 40px;
}

.nav__logo {
  font-family: var(--font-mono);
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 2px;
}

.nav__logo-bracket {
  color: var(--color-accent);
}

.nav__links {
  display: flex;
  gap: 36px;
}

.nav__link {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-muted);
  transition: color var(--duration-fast) var(--ease-out);
  position: relative;
}

.nav__link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--color-accent);
  border-radius: 1px;
  transition: width var(--duration-normal) var(--ease-out);
}

.nav__link:hover {
  color: var(--text-primary);
}

.nav__link:hover::after {
  width: 100%;
}

.footer {
  background: var(--bg-dark);
  color: var(--text-on-dark);
  text-align: center;
  padding: var(--space-3xl) var(--space-lg);
}

.footer__text {
  font-size: 14px;
  color: var(--text-on-dark-secondary);
  margin-bottom: var(--space-sm);
}

.footer__heart {
  color: var(--color-pink);
}

.footer__copy {
  font-size: 12px;
  color: var(--text-on-dark-muted);
}

.footer__icp {
  margin-top: var(--space-sm);
  font-size: 12px;
  color: var(--text-on-dark-muted);
}

.footer__icp-link {
  color: #749ae3;
  text-decoration: none;
  transition: opacity var(--duration-fast) var(--ease-out);
}

.footer__icp-link:hover {
  opacity: 0.8;
}

.footer__icp-sep {
  display: inline-block;
  width: 20px;
}

@media (max-width: 768px) {
  .nav {
    padding: 14px 20px;
  }

  .nav__links {
    gap: 20px;
  }

  .nav__link {
    font-size: 13px;
  }
}
</style>
