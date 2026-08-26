<template>
  <Transition name="terminal">
    <div v-if="visible" class="terminal-overlay" @click.self="$emit('close')">
      <div class="terminal" :class="{ 'terminal--maximized': isMaximized }">
        <div class="terminal__header">
          <div class="terminal__dots">
            <span class="terminal__dot terminal__dot--red" @click="$emit('close')" />
            <span class="terminal__dot terminal__dot--yellow" @click="toggleMaximize" />
            <span class="terminal__dot terminal__dot--green" />
          </div>
          <span class="terminal__title">richard@portfolio ~ %</span>
          <div class="terminal__header-spacer" />
        </div>
        <div ref="bodyRef" class="terminal__body" @click="focusInput">
          <div
            v-for="(line, i) in displayLines"
            :key="i"
            class="terminal__line"
            :class="line.class"
          >
            <span v-if="line.prompt" class="terminal__prompt">richard@portfolio&nbsp;~&nbsp;%&nbsp;</span>
            <span v-if="line.type === 'input'" class="terminal__input-text">{{ line.text }}</span>
            <span v-else v-html="line.text" />
          </div>
          <div class="terminal__input-line" v-if="!isTyping">
            <span class="terminal__prompt">richard@portfolio&nbsp;~&nbsp;%&nbsp;</span>
            <span class="terminal__input-text">{{ input }}</span>
            <span class="terminal__cursor" />
          </div>
          <input
            ref="inputRef"
            v-model="input"
            class="terminal__hidden-input"
            @keydown="onKeydown"
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            spellcheck="false"
          />
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, watch, nextTick, onMounted } from 'vue'

const props = defineProps<{ visible: boolean }>()
const emit = defineEmits<{ close: [] }>()

interface DisplayLine {
  text: string
  prompt?: boolean
  class?: string
  type?: 'input' | 'output'
}

const inputRef = ref<HTMLInputElement>()
const bodyRef = ref<HTMLDivElement>()
const input = ref('')
const history = ref<string[]>([])
const historyIndex = ref(-1)
const displayLines = ref<DisplayLine[]>([])
const isTyping = ref(false)
const isMaximized = ref(false)

const WELCOME: DisplayLine[] = [
  { text: '' },
  { text: '  ╔══════════════════════════════════════════╗', class: 'terminal__c-accent' },
  { text: '  ║                                          ║', class: 'terminal__c-accent' },
  { text: '  ║   Welcome to Richard\'s Portfolio Terminal ║', class: 'terminal__c-accent' },
  { text: '  ║   Type <span class="terminal__c-green">help</span> to see available commands      ║', class: 'terminal__c-accent' },
  { text: '  ║                                          ║', class: 'terminal__c-accent' },
  { text: '  ╚══════════════════════════════════════════╝', class: 'terminal__c-accent' },
  { text: '' },
]

const COMMANDS: Record<string, () => DisplayLine[]> = {
  help: () => [
    { text: '' },
    { text: '  Available commands:', class: 'terminal__c-bold' },
    { text: '' },
    { text: '    <span class="terminal__c-green">help</span>            Show this help message' },
    { text: '    <span class="terminal__c-green">about</span>           About me' },
    { text: '    <span class="terminal__c-green">projects</span>        View my projects' },
    { text: '    <span class="terminal__c-green">skills</span>          View my tech stack' },
    { text: '    <span class="terminal__c-green">whoami</span>          Who am I?' },
    { text: '    <span class="terminal__c-green">ls</span>              List directory contents' },
    { text: '    <span class="terminal__c-green">cat README.md</span>    Read my introduction' },
    { text: '    <span class="terminal__c-green">github</span>          Open GitHub profile' },
    { text: '    <span class="terminal__c-green">bilibili</span>        Open Bilibili channel' },
    { text: '    <span class="terminal__c-green">contact</span>         Show contact info' },
    { text: '    <span class="terminal__c-green">clear</span>           Clear terminal' },
    { text: '    <span class="terminal__c-green">history</span>         Show command history' },
    { text: '    <span class="terminal__c-green">sudo hire ricky</span>  ???' },
    { text: '' },
  ],

  about: () => [
    { text: '' },
    { text: '  ╭─────────────────────────────────────────╮', class: 'terminal__c-dim' },
    { text: '  │  <span class="terminal__c-bold">煜奇同学 / Richard</span>                    │', class: 'terminal__c-dim' },
    { text: '  ╰─────────────────────────────────────────╯', class: 'terminal__c-dim' },
    { text: '' },
    { text: '  大学生 · 后端开发 · Vibe Coding' },
    { text: '' },
    { text: '  专注于<span class="terminal__c-blue">后端技术</span>，也专注于<span class="terminal__c-blue">春考专业培训</span>。' },
    { text: '  关注<span class="terminal__c-blue">可维护性</span>与<span class="terminal__c-blue">清晰边界</span>。' },
    { text: '' },
    { text: '  B 站 ID「煜奇同学」用于视频化的知识输出，' },
    { text: '  针对于山东春考软件专业。' },
    { text: '' },
  ],

  projects: () => [
    { text: '' },
    { text: '  Projects:', class: 'terminal__c-bold' },
    { text: '' },
    { text: '  <span class="terminal__c-cyan">▸</span> <span class="terminal__c-bold">Richard Portfolio</span>' },
    { text: '    个人网站，Vue 3 + TypeScript' },
    { text: '    <span class="terminal__c-dim">github.com/Epiphany0130</span>' },
    { text: '' },
    { text: '  <span class="terminal__c-cyan">▸</span> <span class="terminal__c-bold">更多项目</span>' },
    { text: '    请访问 <span class="terminal__c-green">github.com/Epiphany0130</span>' },
    { text: '' },
  ],

  skills: () => [
    { text: '' },
    { text: '  Tech Stack:', class: 'terminal__c-bold' },
    { text: '' },
    { text: '  <span class="terminal__c-gold">Languages</span>     Java, JavaScript, SQL, Markdown' },
    { text: '  <span class="terminal__c-green">Frameworks</span>    Spring Boot, MyBatis-Plus, Vue.js, Node.js' },
    { text: '  <span class="terminal__c-blue">Databases</span>     MySQL, Redis' },
    { text: '  <span class="terminal__c-purple">AI</span>            Spring AI, LangChain4j, MCP, RAG, Agent' },
    { text: '  <span class="terminal__c-orange">Tools</span>         Git, Maven, IDEA, Cursor, Claude Code' },
    { text: '' },
  ],

  whoami: () => [
    { text: '' },
    { text: '  <span class="terminal__c-bold">煜奇同学</span> — 大学生 / 后端开发者 / 内容创作者' },
    { text: '  Location: Shandong, China' },
    { text: '  Role: Full-Stack Developer & AI Enthusiast' },
    { text: '' },
  ],

  ls: () => [
    { text: '' },
    { text: '  <span class="terminal__c-blue">drwxr-xr-x</span>  about/' },
    { text: '  <span class="terminal__c-blue">drwxr-xr-x</span>  projects/' },
    { text: '  <span class="terminal__c-blue">drwxr-xr-x</span>  skills/' },
    { text: '  <span class="terminal__c-blue">drwxr-xr-x</span>  contact/' },
    { text: '  <span class="terminal__c-green">-rwxr-xr-x</span>  README.md' },
    { text: '  <span class="terminal__c-green">-rwxr-xr-x</span>  .vimrc' },
    { text: '  <span class="terminal__c-dim">-rw-r--r--</span>  .bash_history' },
    { text: '' },
  ],

  'cat README.md': () => [
    { text: '' },
    { text: '  # 煜奇同学 / Richard' },
    { text: '' },
    { text: '  > 大学生 · 后端开发 · Vibe Coding' },
    { text: '' },
    { text: '  你好！我是煜奇同学，一名热爱技术的大学生。' },
    { text: '  主要方向是 Java 后端开发，同时也探索全栈和 AI 领域。' },
    { text: '' },
    { text: '  我相信好的代码应该：<span class="terminal__c-green">可读</span>、<span class="terminal__c-green">可维护</span>、<span class="terminal__c-green">有清晰的边界</span>。' },
    { text: '' },
    { text: '  在 B 站分享山东春考软件专业的教学内容。' },
    { text: '  欢迎交流！' },
    { text: '' },
  ],

  github: () => {
    window.open('https://github.com/Epiphany0130', '_blank')
    return [{ text: '  Opening GitHub profile in new tab...', class: 'terminal__c-green' }]
  },

  bilibili: () => {
    window.open('https://space.bilibili.com', '_blank')
    return [{ text: '  Opening Bilibili channel in new tab...', class: 'terminal__c-pink' }]
  },

  contact: () => [
    { text: '' },
    { text: '  Contact:', class: 'terminal__c-bold' },
    { text: '' },
    { text: '  <span class="terminal__c-cyan">GitHub</span>   github.com/Epiphany0130' },
    { text: '  <span class="terminal__c-cyan">Email</span>    sdguyq010@gmail.com' },
    { text: '  <span class="terminal__c-cyan">Bilibili</span> 煜奇同学' },
    { text: '' },
  ],

  clear: () => {
    displayLines.value = []
    return []
  },

  history: () => {
    if (history.value.length === 0) return [{ text: '  No history yet.', class: 'terminal__c-dim' }]
    return [
      { text: '' },
      ...history.value.map((cmd, i) => ({ text: `  <span class="terminal__c-dim">${String(i + 1).padStart(4)}</span>  ${cmd}` })),
      { text: '' },
    ]
  },

  'sudo hire ricky': () => [
    { text: '' },
    { text: '  <span class="terminal__c-bold terminal__c-green">✓ Access granted.</span>' },
    { text: '' },
    { text: '  Initiating hiring protocol...' },
    { text: '  Checking skill level................... <span class="terminal__c-green">[OK]</span>' },
    { text: '  Checking project portfolio............ <span class="terminal__c-green">[OK]</span>' },
    { text: '  Checking vibes....................... <span class="terminal__c-green">[OK]</span>' },
    { text: '  Checking sudo permissions............. <span class="terminal__c-green">[OK]</span>' },
    { text: '' },
    { text: '  <span class="terminal__c-bold terminal__c-gold">🎉 Congratulations! You just hired Richard.</span>' },
    { text: '  <span class="terminal__c-dim">Note: This is a binding contract. No refunds.</span>' },
    { text: '' },
  ],
}

function processCommand(cmd: string): DisplayLine[] {
  const trimmed = cmd.trim()
  if (!trimmed) return []

  if (COMMANDS[trimmed]) return COMMANDS[trimmed]()

  return [{ text: `  <span class="terminal__c-red">command not found:</span> ${trimmed}`, class: 'terminal__c-dim' }]
}

async function typeOutput(lines: DisplayLine[]) {
  isTyping.value = true
  for (const line of lines) {
    displayLines.value.push(line)
    await nextTick()
    scrollToBottom()
    await sleep(30)
  }
  isTyping.value = false
  await nextTick()
  scrollToBottom()
}

function execute(cmd: string) {
  displayLines.value.push({ text: cmd, prompt: true, type: 'input' })
  history.value.push(cmd)
  historyIndex.value = -1
  const output = processCommand(cmd)
  if (output.length > 0) typeOutput(output)
}

function scrollToBottom() {
  if (bodyRef.value) bodyRef.value.scrollTop = bodyRef.value.scrollHeight
}

function focusInput() {
  inputRef.value?.focus()
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter') {
    execute(input.value)
    input.value = ''
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    if (history.value.length > 0) {
      if (historyIndex.value < history.value.length - 1) {
        historyIndex.value++
      }
      input.value = history.value[history.value.length - 1 - historyIndex.value] ?? ''
    }
  } else if (e.key === 'ArrowDown') {
    e.preventDefault()
    if (historyIndex.value > 0) {
      historyIndex.value--
      input.value = history.value[history.value.length - 1 - historyIndex.value] ?? ''
    } else {
      historyIndex.value = -1
      input.value = ''
    }
  } else if (e.key === 'l' && e.ctrlKey) {
    e.preventDefault()
    displayLines.value = []
  }
}

function toggleMaximize() {
  isMaximized.value = !isMaximized.value
}

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

watch(() => props.visible, async (v) => {
  if (v) {
    displayLines.value = [...WELCOME]
    input.value = ''
    await nextTick()
    focusInput()
    scrollToBottom()
  }
})

onMounted(() => {
  if (props.visible) {
    displayLines.value = [...WELCOME]
    nextTick(() => {
      focusInput()
      scrollToBottom()
    })
  }
})
</script>

<style scoped>
/* ── Overlay ── */
.terminal-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

/* ── Window ── */
.terminal {
  width: 100%;
  max-width: 720px;
  height: 480px;
  background: #0c0c0e;
  border-radius: 12px;
  border: 1px solid #27272a;
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.03),
    0 24px 80px rgba(0, 0, 0, 0.6),
    0 0 120px rgba(37, 99, 235, 0.06);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.7;
}

.terminal--maximized {
  max-width: 100%;
  width: 100%;
  height: 100%;
  border-radius: 0;
  border: none;
}

/* ── Header ── */
.terminal__header {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: #131316;
  border-bottom: 1px solid #1e1e22;
  -webkit-app-region: drag;
  user-select: none;
}

.terminal__dots {
  display: flex;
  gap: 8px;
}

.terminal__dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  cursor: pointer;
  transition: opacity var(--duration-fast);
  -webkit-app-region: no-drag;
}

.terminal__dot:hover { opacity: 0.8; }

.terminal__dot--red { background: #ff5f57; }
.terminal__dot--yellow { background: #febc2e; }
.terminal__dot--green { background: #28c840; }

.terminal__title {
  flex: 1;
  text-align: center;
  color: #71717a;
  font-size: 12px;
  letter-spacing: 0.3px;
}

.terminal__header-spacer {
  width: 52px;
}

/* ── Body ── */
.terminal__body {
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px;
  cursor: text;
  scrollbar-width: thin;
  scrollbar-color: #27272a transparent;
}

.terminal__body::-webkit-scrollbar {
  width: 6px;
}

.terminal__body::-webkit-scrollbar-track {
  background: transparent;
}

.terminal__body::-webkit-scrollbar-thumb {
  background: #27272a;
  border-radius: 3px;
}

/* ── Lines ── */
.terminal__line {
  white-space: pre-wrap;
  word-break: break-word;
  color: #d4d4d8;
}

.terminal__prompt {
  color: var(--color-green);
  font-weight: 500;
}

.terminal__input-text {
  color: #fafafa;
}

/* ── Input line ── */
.terminal__input-line {
  display: flex;
  align-items: center;
  white-space: pre;
}

.terminal__hidden-input {
  position: absolute;
  left: -9999px;
  opacity: 0;
  width: 0;
  height: 0;
}

/* ── Cursor ── */
.terminal__cursor {
  display: inline-block;
  width: 8px;
  height: 16px;
  background: var(--color-green);
  animation: terminal-blink 1s step-end infinite;
  vertical-align: text-bottom;
  margin-left: 1px;
}

@keyframes terminal-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

/* ── Color utilities ── */
.terminal__c-green :deep(.terminal__c-green),
:deep(.terminal__c-green) { color: #10b981; }
:deep(.terminal__c-blue) { color: #3b82f6; }
:deep(.terminal__c-cyan) { color: #06b6d4; }
:deep(.terminal__c-purple) { color: #a78bfa; }
:deep(.terminal__c-gold) { color: #f59e0b; }
:deep(.terminal__c-orange) { color: #f97316; }
:deep(.terminal__c-pink) { color: #ec4899; }
:deep(.terminal__c-red) { color: #ef4444; }
:deep(.terminal__c-bold) { font-weight: 600; }
:deep(.terminal__c-dim) { color: #52525b; }
:deep(.terminal__c-accent) { color: #3b82f6; }

/* ── Transition ── */
.terminal-enter-active {
  transition: opacity 0.25s var(--ease-out);
}
.terminal-enter-active .terminal {
  transition: transform 0.3s var(--ease-spring), opacity 0.25s var(--ease-out);
}
.terminal-leave-active {
  transition: opacity 0.2s var(--ease-out);
}
.terminal-leave-active .terminal {
  transition: transform 0.2s var(--ease-out), opacity 0.2s var(--ease-out);
}

.terminal-enter-from {
  opacity: 0;
}
.terminal-enter-from .terminal {
  opacity: 0;
  transform: scale(0.95) translateY(12px);
}
.terminal-leave-to {
  opacity: 0;
}
.terminal-leave-to .terminal {
  opacity: 0;
  transform: scale(0.97) translateY(8px);
}

/* ── Mobile ── */
@media (max-width: 768px) {
  .terminal-overlay {
    padding: 0;
    align-items: stretch;
    justify-content: stretch;
  }

  .terminal {
    max-width: 100%;
    width: 100%;
    height: 100%;
    border-radius: 0;
    border: none;
  }

  .terminal__body {
    padding: 12px 14px;
    font-size: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .terminal-enter-active,
  .terminal-enter-active .terminal,
  .terminal-leave-active,
  .terminal-leave-active .terminal {
    transition-duration: 0.01ms;
  }

  .terminal__cursor {
    animation: none;
    opacity: 1;
  }
}
</style>
