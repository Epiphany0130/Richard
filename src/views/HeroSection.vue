<template>
  <section id="hero" class="hero">
    <div class="hero__content">
      <div class="hero__badge">
        <span class="hero__badge-dot" />
        <span class="hero__badge-text">大学生 / 后端开发</span>
      </div>

      <h1 class="hero__name">
        <span class="hero__name-main">Richard</span>
        <span class="hero__name-sub">煜奇同学</span>
      </h1>

      <p class="hero__subtitle">
        <TypewriterText :texts="[
          'Java Backend Developer',
          'Full-Stack Engineer',
          'AI Tool Builder',
          'Vibe Coding'
        ]" />
      </p>

      <p class="hero__desc">
        Java 后端开发，专注 Spring Boot 生态与 AI 应用落地。<br />
        关注可维护性与清晰边界，本站沉淀项目与技术实践。
      </p>

      <div class="hero__actions">
        <a href="#tools" class="hero__btn hero__btn--primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
          View Projects
        </a>
        <a href="#contact" class="hero__btn hero__btn--secondary">
          Get in Touch
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </a>
        <router-link to="/coleman" class="hero__btn hero__btn--secret">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
            <polyline points="10 17 15 12 10 7"/>
            <line x1="15" y1="12" x2="3" y2="12"/>
          </svg>
          别点我
        </router-link>
      </div>
    </div>

    <div class="hero__scroll">
      <span>SCROLL</span>
      <div class="hero__scroll-line" />
    </div>
  </section>
</template>

<script setup lang="ts">
import TypewriterText from '../components/TypewriterText.vue'
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 120px 24px 80px;
  background: var(--bg-primary);
  z-index: var(--z-content);
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: -200px;
  right: -200px;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(37, 99, 235, 0.06) 0%, transparent 70%);
  pointer-events: none;
}

.hero::after {
  content: '';
  position: absolute;
  bottom: -150px;
  left: -150px;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(124, 58, 237, 0.04) 0%, transparent 70%);
  pointer-events: none;
}

.hero__content {
  text-align: center;
  max-width: 800px;
  animation: fade-in-up 0.8s var(--ease-out) both;
}

.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  border-radius: 100px;
  background: rgba(37, 99, 235, 0.06);
  border: 1px solid rgba(37, 99, 235, 0.12);
  margin-bottom: 32px;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-accent);
}

.hero__badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-green);
  animation: pulse-glow 2s ease-in-out infinite;
}

.hero__name {
  margin-bottom: 24px;
}

.hero__name-main {
  display: block;
  font-family: var(--font-heading);
  font-size: clamp(56px, 12vw, 120px);
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.03em;
  line-height: 1;
}

.hero__name-sub {
  display: block;
  font-family: var(--font-mono);
  font-size: clamp(16px, 2.5vw, 22px);
  font-weight: 400;
  color: var(--text-muted);
  margin-top: 12px;
  letter-spacing: 2px;
}

.hero__subtitle {
  font-family: var(--font-mono);
  font-size: clamp(15px, 2vw, 18px);
  margin-bottom: 24px;
  min-height: 1.6em;
  color: var(--color-accent);
}

.hero__desc {
  font-size: 17px;
  color: var(--text-secondary);
  line-height: 1.8;
  margin-bottom: 40px;
  max-width: 520px;
  margin-left: auto;
  margin-right: auto;
}

.hero__actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.hero__btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px;
  border-radius: var(--radius-md);
  font-size: 15px;
  font-weight: 600;
  transition: all var(--duration-normal) var(--ease-out);
  cursor: pointer;
}

.hero__btn--primary {
  background: var(--text-primary);
  color: #fff;
}

.hero__btn--primary:hover {
  background: #27272A;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.hero__btn--secondary {
  border: 1.5px solid var(--border-light);
  color: var(--text-primary);
}

.hero__btn--secondary:hover {
  border-color: var(--text-primary);
  transform: translateY(-2px);
}

.hero__btn--secret {
  border: 1.5px dashed rgba(239, 68, 68, 0.5);
  color: rgba(239, 68, 68, 0.8);
  font-size: 14px;
  animation: secret-pulse 2s ease-in-out infinite;
}

.hero__btn--secret:hover {
  border-color: rgba(239, 68, 68, 0.8);
  color: rgba(239, 68, 68, 1);
  transform: translateY(-2px);
  box-shadow: 0 0 20px rgba(239, 68, 68, 0.15);
}

@keyframes secret-pulse {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
}

.hero__scroll {
  position: absolute;
  bottom: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 2px;
  color: var(--text-muted);
  animation: scroll-indicator 2s ease-in-out infinite;
}

.hero__scroll-line {
  width: 1px;
  height: 40px;
  background: linear-gradient(to bottom, var(--text-muted), transparent);
}

@media (max-width: 768px) {
  .hero {
    padding: 100px 20px 80px;
  }

  .hero__actions {
    flex-direction: column;
    align-items: center;
  }

  .hero__btn {
    width: 100%;
    max-width: 260px;
    justify-content: center;
  }
}
</style>
