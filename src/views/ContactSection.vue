<template>
  <section id="contact" class="contact section-dark">
    <div class="contact__inner">
      <ScrollReveal>
        <SectionTitle label="Contact" :dark="true">Get in Touch</SectionTitle>
      </ScrollReveal>

      <ScrollReveal :delay="1">
        <p class="contact__desc">
          有问题想交流？有项目想合作？或者只是想打个招呼？<br />
          随时联系我，Always open to new opportunities。
        </p>
      </ScrollReveal>

      <ScrollReveal :delay="2">
        <div class="contact__links">
          <a
            v-for="link in contactLinks"
            :key="link.label"
            :href="link.href"
            target="_blank"
            rel="noopener"
            class="contact__link"
          >
            <span class="contact__link-icon" v-html="link.icon" />
            <div class="contact__link-info">
              <span class="contact__link-label">{{ link.label }}</span>
              <span class="contact__link-value">{{ link.value }}</span>
            </div>
            <svg class="contact__link-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>
        </div>
      </ScrollReveal>

      <ScrollReveal :delay="3">
        <div class="contact__cta">
          <a href="mailto:sdguyq010@gmail.com" class="contact__email-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect width="20" height="16" x="2" y="4" rx="2"/>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
            </svg>
            sdguyq010@gmail.com
          </a>
        </div>
      </ScrollReveal>
    </div>
  </section>
</template>

<script setup lang="ts">
import ScrollReveal from '../components/ScrollReveal.vue'

const contactLinks = [
  {
    label: 'GitHub',
    value: 'Epiphany0130',
    href: 'https://github.com/Epiphany0130',
    icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>',
  },
  {
    label: 'Email',
    value: 'sdguyq010@gmail.com',
    href: 'mailto:sdguyq010@gmail.com',
    icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  },
  {
    label: 'Bilibili',
    value: '煜奇同学',
    href: 'https://space.bilibili.com/389130260',
    icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.813 4.653h.854c1.51.054 2.769.578 3.773 1.574 1.004.995 1.524 2.249 1.56 3.76v7.36c-.036 1.51-.556 2.769-1.56 3.773s-2.262 1.524-3.773 1.56H5.333c-1.51-.036-2.769-.556-3.773-1.56S.036 18.858 0 17.347v-7.36c.036-1.511.556-2.765 1.56-3.76 1.004-.996 2.262-1.52 3.773-1.574h.774l-1.174-1.12a1.234 1.234 0 0 1-.373-.906c0-.356.124-.658.373-.907l.027-.027c.267-.249.573-.373.92-.373.347 0 .653.124.92.373L9.653 4.44c.071.071.134.142.187.213h4.267a.836.836 0 0 1 .16-.213l2.853-2.747c.267-.249.573-.373.92-.373.347 0 .662.124.929.373.249.249.373.551.373.907 0 .355-.124.657-.373.906zM5.333 7.24c-.746.018-1.373.276-1.88.773-.506.498-.769 1.13-.786 1.894v7.52c.017.764.28 1.395.786 1.893.507.498 1.134.756 1.88.773h13.334c.746-.017 1.373-.275 1.88-.773.506-.498.769-1.129.786-1.893v-7.52c-.017-.765-.28-1.396-.786-1.894-.507-.497-1.134-.755-1.88-.773zM8 11.107c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c.017-.391.15-.711.4-.96.249-.249.56-.373.933-.373zm8 0c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c.017-.391.15-.711.4-.96.249-.249.56-.373.933-.373z"/></svg>',
  },
]
</script>

<style scoped>
.contact {
  padding: var(--space-4xl) 24px;
}

.contact__inner {
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
}

.contact__desc {
  font-size: 17px;
  color: var(--text-on-dark-secondary);
  line-height: 1.8;
  margin-bottom: 48px;
}

.contact__links {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 48px;
}

.contact__link {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 24px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-dark);
  background: rgba(255, 255, 255, 0.02);
  transition: all var(--duration-normal) var(--ease-out);
  text-align: left;
}

.contact__link:hover {
  border-color: var(--color-accent);
  background: rgba(37, 99, 235, 0.06);
  transform: translateX(4px);
}

.contact__link-icon {
  color: var(--text-on-dark-secondary);
  flex-shrink: 0;
  display: flex;
}

.contact__link:hover .contact__link-icon {
  color: var(--color-accent-light);
}

.contact__link-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.contact__link-label {
  font-weight: 600;
  font-size: 15px;
  color: var(--text-on-dark);
}

.contact__link-value {
  color: var(--text-on-dark-muted);
  font-size: 13px;
  font-family: var(--font-mono);
}

.contact__link-arrow {
  color: var(--text-on-dark-muted);
  flex-shrink: 0;
  transition: transform var(--duration-fast) var(--ease-out);
}

.contact__link:hover .contact__link-arrow {
  transform: translateX(4px);
  color: var(--color-accent-light);
}

.contact__email-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 16px 36px;
  border-radius: var(--radius-md);
  background: #fff;
  color: var(--bg-dark);
  font-size: 16px;
  font-weight: 600;
  transition: all var(--duration-normal) var(--ease-out);
}

.contact__email-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(255, 255, 255, 0.15);
}

@media (max-width: 768px) {
  .contact__link {
    flex-direction: column;
    text-align: center;
    gap: 10px;
  }
}
</style>
