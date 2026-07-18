<template>
  <section id="about" class="about section-dark">
    <div class="about__inner">
      <ScrollReveal>
        <SectionTitle label="About Me" :dark="true">个人介绍</SectionTitle>
      </ScrollReveal>

      <div class="about__grid">
        <ScrollReveal :delay="1" class="about__intro">
          <div class="about__avatar">
            <div class="about__avatar-ring" />
            <div class="about__avatar-inner">R</div>
          </div>
          <div class="about__text">
            <p>
              我是好人！专注于<span class="highlight">后端技术</span>，也专注于<span class="highlight">春考专业培训</span>。
            </p>
            <p>
              我关注<span class="highlight">可维护性</span>与<span class="highlight">清晰边界</span>。
              本站用于沉淀项目、文档与技术实践；同时也记录一些教学与学习输出。
            </p>
            <p>
              B 站 ID「煜奇同学」用于视频化的知识输出；针对于山东春考软件专业。
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal :delay="2" class="about__skills">
          <h3 class="about__skills-title">技能焦点</h3>
          <div class="about__skills-body">
            <div class="about__skills-grid">
            <div v-for="category in skillCategories" :key="category.name" class="skill-group">
              <h4 class="skill-group__name">{{ category.name }}</h4>
              <div class="skill-group__tags">
                <SkillTag
                  v-for="skill in category.skills"
                  :key="skill.name"
                  :label="skill.name"
                  :color="skill.color"
                  :dark="true"
                />
              </div>
            </div>
          </div>
            <div class="about__eyes">
              <Eyes :size="80" :dark="true" />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ScrollReveal from '../components/ScrollReveal.vue'
import SectionTitle from '../components/SectionTitle.vue'
import SkillTag from '../components/SkillTag.vue'
import Eyes from '../components/Eyes.vue'

const skillCategories = [
  {
    name: 'Languages',
    skills: [
      { name: 'Java', color: '#f59e0b' },
      { name: 'JavaScript', color: '#fbbf24' },
      { name: 'SQL', color: '#38bdf8' },
      { name: 'Markdown', color: '#a1a1aa' },
    ],
  },
  {
    name: 'Frameworks',
    skills: [
      { name: 'Spring Boot', color: '#34d399' },
      { name: 'MyBatis-Plus', color: '#34d399' },
      { name: 'Vue.js', color: '#34d399' },
      { name: 'Node.js', color: '#34d399' },
      { name: 'Ant Design', color: '#38bdf8' },
    ],
  },
  {
    name: 'Databases',
    skills: [
      { name: 'MySQL', color: '#38bdf8' },
      { name: 'Redis', color: '#f472b6' },
    ],
  },
  {
    name: 'AI',
    skills: [
      { name: 'Spring AI', color: '#a78bfa' },
      { name: 'LangChain4j', color: '#a78bfa' },
      { name: 'MCP', color: '#a78bfa' },
      { name: 'RAG', color: '#a78bfa' },
      { name: 'Agent', color: '#a78bfa' },
      { name: 'Prompt Engineering', color: '#a78bfa' },
    ],
  },
  {
    name: 'Tools',
    skills: [
      { name: 'Git', color: '#f97316' },
      { name: 'Maven', color: '#ef4444' },
      { name: 'IDEA', color: '#a78bfa' },
      { name: 'Cursor', color: '#38bdf8' },
      { name: 'Claude Code', color: '#fbbf24' },
      { name: 'Apifox', color: '#f97316' },
      { name: 'Navicat', color: '#38bdf8' },
    ],
  },
]
</script>

<style scoped>
.about {
  padding: var(--space-4xl) 24px;
}

.about__inner {
  max-width: 900px;
  margin: 0 auto;
}

.about__grid {
  display: grid;
  gap: var(--space-3xl);
}

.about__intro {
  display: flex;
  gap: 48px;
  align-items: flex-start;
}

.about__avatar {
  position: relative;
  flex-shrink: 0;
  width: 100px;
  height: 100px;
}

.about__avatar-ring {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 2px solid transparent;
  background: linear-gradient(135deg, var(--color-accent), var(--color-purple)) border-box;
  -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  animation: rotate-slow 8s linear infinite;
}

.about__avatar-inner {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: rgba(37, 99, 235, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-heading);
  font-size: 36px;
  font-weight: 700;
  color: var(--color-accent-light);
}

.about__text {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.about__text p {
  font-size: 16px;
  color: var(--text-on-dark-secondary);
  line-height: 1.8;
}

.highlight {
  color: var(--color-accent-light);
  font-weight: 500;
}

.about__skills-title {
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 24px;
}

.about__skills {
  position: relative;
}

.about__skills-body {
  display: flex;
  align-items: flex-start;
}

.about__eyes {
  position: absolute;
  top: 140px;
  right: -60px;
}

.about__skills-grid {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.skill-group__name {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 500;
  color: var(--text-on-dark-muted);
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: 10px;
}

.skill-group__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

@media (max-width: 768px) {
  .about__intro {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .about__skills-body {
    flex-direction: column;
    align-items: center;
  }

  .about__eyes {
    display: none;
  }
}
</style>
