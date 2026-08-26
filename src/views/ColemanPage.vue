<template>
  <div class="wrapper home" @mousemove="onMouseMove" @touchmove.prevent="onTouchMove" @touchend="onTouchEnd">
    <div class="home-animations">
      <div v-show="stage === 1" class="home-animation home-animation--1">
        <img src="/stickers/2.png" style="top:43%;left:15%;width:15%;height:auto;" alt="">
        <img src="/stickers/1.png" style="bottom:43%;right:15%;width:15%;height:auto;" alt="">
      </div>
      <div v-show="stage === 2" class="home-animation home-animation--2">
        <img src="/stickers/4.png" style="bottom:30%;left:10%;width:20%;height:auto;" alt="">
        <img src="/stickers/3.png" style="top:15%;right:10%;width:20%;height:auto;" alt="">
      </div>
      <div v-show="stage === 3" class="home-animation home-animation--3">
        <img src="/stickers/5.png" class="center-x" style="position:fixed;top:0;left:58%;width:auto;height:80%;" alt="">
      </div>
      <div v-show="stage === 4" class="home-animation home-animation--4">
        <img src="/stickers/6.png" class="center-x" style="position:fixed;bottom:0;left:63%;width:auto;height:66%;" alt="">
      </div>
      <div v-show="stage === 5" class="home-animation home-animation--5">
        <img src="/stickers/7.png" class="dog-phone" style="position:fixed;bottom:0;left:0;width:70%;max-width:960px;height:auto;" alt="">
        <img src="/stickers/12.png" class="thumbs" style="position:fixed;top:10%;right:0;width:33%;max-width:600px;height:auto;" alt="">
      </div>
      <div v-show="stage === 6" class="home-animation home-animation--6">
        <img src="/stickers/8.png" class="bulldog" style="top:10%;right:10%;width:33%;height:auto;" alt="">
        <img src="/stickers/1.gif" class="dancing-cat" style="position:fixed;bottom:0;left:10px;height:70vmin;width:auto;" alt="">
      </div>
      <div v-show="stage === 7" class="home-animation home-animation--7">
        <img src="/stickers/11.png" style="position:fixed;bottom:0;right:10%;height:70vmin;width:auto;" alt="">
        <div class="animation__plane">
          <img src="/stickers/10.png" style="top:10%;right:0;width:60%;height:auto;" alt="">
        </div>
      </div>
      <div v-show="stage === 8" class="home-animation home-animation--8">
        <div class="animation__dog-skateboard">
          <img src="/stickers/14.png" class="center-y" style="top:50%;right:0;width:auto;height:50%;" alt="">
        </div>
      </div>
      <div v-show="stage === 9" class="home-animation home-animation--9">
        <img src="/stickers/9.png" class="center-xy" style="top:50%;left:50%;width:90%;height:auto;" alt="">
        <img src="/stickers/13.png" class="center-x pointing" style="top:-10%;left:75%;width:auto;height:40%;" alt="">
      </div>
    </div>
    <div v-show="stage === 9" class="home-animation home-animation--8 home-animation--8__explosions">
      <img src="/stickers/2.gif" class="center-y home-animation--8__explosion" style="position:fixed;top:50%;left:0;width:50%;height:auto;" alt="">
      <img src="/stickers/2.gif" class="center-y home-animation--8__explosion" style="position:fixed;top:50%;right:0;width:50%;height:auto;" alt="">
    </div>

    <!-- Content -->
    <div class="content-block">
      <div class="content-block__inner">
        <div id="output">
          <span>{{ introText }}</span>
          <div class="size-guide">
            <strong class="red">你的竞争对手可能正在找我。<br>你敢冒这个险吗?</strong><br>
            <strong>现在就联系我</strong>，把我的大厂经验带到你的项目中。
            已证明能交付高质量产品。已证明能让客户满意。已证明足够灵活。
            已证明精通 Spring Boot、Vue、LangChain4j 等技术。
            立刻行动，抢先一步。<strong class="red">现在就给我发邮件，或者在 GitHub 上找到我</strong>
          </div>
        </div>
      </div>
    </div>

    <!-- Slider -->
    <div class="slider-wrap">
      <div class="slider-track" ref="trackRef" @mousedown="startDrag" @touchstart.prevent="startDrag">
        <div class="slider-fill" :style="{ width: sliderPct + '%' }"></div>
        <div class="slider-handle" :style="{ left: sliderPct + '%' }"></div>
      </div>
      <div class="slider__scale">
        <span>少一点推销</span>
        <span>多一点推销</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const SLIDER_MAX = 63
const sliderVal = ref(0)
const isDragging = ref(false)
const trackRef = ref<HTMLElement | null>(null)

const sliderPct = computed(() => (sliderVal.value / SLIDER_MAX) * 100)

const introTexts: [number, string][] = [
  [0, '对，没错，我是个学生，会玩电脑。'],
  [2, '我写代码。很多代码。'],
  [4, '前端后端，我都能搞定。'],
  [6, 'Spring Boot、Vue、LangChain4j——来者不拒。'],
  [8, '我在山东上学，但想靠写代码吃饭，全国可飞～'],
  [10, '我的代码风格?我在致力于写出干净、优雅、可维护的代码。'],
  [12, '文档当然也会写。(毕竟现在有 AI，代码都是 AI 写，更何况文档)'],
  [14, '我能在一天内搭好一个完整的项目。(当然用 AI 了!)'],
  [16, 'GitHub?看看就行吧，实话说，我自己都感觉没什么有用的东西。'],
  [18, '我会熬夜到凌晨写一个项目。'],
  [20, '如果你想让我帮你写项目，来者不拒，什么项目都接。'],
  [22, '我在学校担任院级组织科创空间总负责人，兼 AI 全栈方向负责人。'],
  [24, '我带领团队同学写代码、做项目、学技术。'],
  [26, '跟我合作学习的同学，没有一个说不好的。'],
  [28, '我也做过学院、学校的项目，我能让老师闭嘴，用代码说话。'],
  [30, '我一个人能顶一个团队。'],
  [32, '我说的。不服来战。'],
  [34, '我写的不是代码，是艺术品。'],
  [36, '好吧，其实是代码。但是是好看的代码。至少我自己觉得。'],
  [38, '我能在你喝完咖啡之前写完一个功能。'],
  [40, '真的。但我没试过。'],
  [42, '我不仅写代码，我还写注释。是的，我是个好人。'],
  [44, '你还在犹豫什么?'],
  [46, '你的竞争对手可能已经在联系我了。'],
  [48, '我说真的。你确定不着急?'],
  [50, '我已经开始想象你的项目在我手里发光的样子了。'],
  [52, '拜托，我真的很好用。'],
  [54, '给我一个机会。我不会让你失望的。'],
  [56, '求你了！！'],
  [58, '我真的可以加班。不骗你。'],
  [60, ' sdguyq@163.com ，现在就发。'],
  [62, '拜托了。我真的很好用。'],
  [63, '求你了。我甚至可以通宵。'],
]

const stage = computed(() => {
  const v = sliderVal.value
  if (v <= 47) return 0
  if (v <= 48) return 1
  if (v <= 49) return 2
  if (v <= 50) return 3
  if (v <= 51) return 4
  if (v <= 53) return 5
  if (v <= 55) return 6
  if (v <= 57) return 7
  if (v <= 59) return 8
  return 9
})

const introText = computed(() => {
  let result = introTexts[0][1]
  for (const [threshold, text] of introTexts) {
    if (sliderVal.value >= threshold) result = text
  }
  return result
})

function updateProgress(clientX: number) {
  if (!trackRef.value) return
  const rect = trackRef.value.getBoundingClientRect()
  const x = clientX - rect.left
  sliderVal.value = Math.max(0, Math.min(SLIDER_MAX, Math.round((x / rect.width) * SLIDER_MAX)))
}

function startDrag(e: MouseEvent | TouchEvent) {
  isDragging.value = true
  const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
  updateProgress(clientX)
}

function onMouseMove(e: MouseEvent) {
  if (!isDragging.value) return
  updateProgress(e.clientX)
}

function onTouchMove(e: TouchEvent) {
  if (!isDragging.value) return
  updateProgress(e.touches[0].clientX)
}

function onMouseUp() { isDragging.value = false }
function onTouchEnd() { isDragging.value = false }

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'ArrowRight') {
    sliderVal.value = Math.min(SLIDER_MAX, sliderVal.value + 1)
    e.preventDefault()
  } else if (e.key === 'ArrowLeft') {
    sliderVal.value = Math.max(0, sliderVal.value - 1)
    e.preventDefault()
  }
}

onMounted(() => {
  window.addEventListener('mouseup', onMouseUp)
  window.addEventListener('touchend', onTouchEnd)
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('mouseup', onMouseUp)
  window.removeEventListener('touchend', onTouchEnd)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Work+Sans:ital,wght@0,300;0,400;0,500;0,700;0,800;1,400&display=swap');

.wrapper {
  position: fixed; inset: 0;
  background: #000; color: #fff;
  overflow: hidden; user-select: none; -webkit-user-select: none;
  font: 400 16px 'Work Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
}
.home { background: #000; color: #fff; }

.back-nav { position: fixed; top: 0; left: 0; z-index: 200; padding: 20px 40px; }
.back-link {
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 13px; font-weight: 500; color: rgba(255,255,255,0.35);
  text-decoration: none; transition: color 0.2s;
}
.back-link:hover { color: rgba(255,255,255,0.7); }

.home-animations {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  z-index: 10; pointer-events: none;
}
.home-animation {
  position: absolute; top: 0; left: 0; width: 100%; height: 100%;
}
.home-animation img {
  position: absolute;
}

/* Stage 1: stickerShow - simple fade in */
.home-animation--1 img { opacity: 0; }
.home-animation--1 img:nth-child(1) {
  animation: stickerShow 0.4s 1s linear forwards;
}
.home-animation--1 img:nth-child(2) {
  animation: stickerShow 0.4s 2s linear forwards;
}

/* Stage 2: stickerShow - staggered */
.home-animation--2 img { opacity: 0; }
.home-animation--2 img:nth-child(2) {
  animation: stickerShow 0.2s 0.5s linear forwards;
}
.home-animation--2 img:nth-child(1) {
  animation: stickerShow 0.2s 1s linear forwards;
}

/* Stage 3: inFromTop */
.home-animation--3 img {
  transform: translate(-50%, -100%);
  animation: inFromTop 0.4s 1s linear forwards;
}

/* Stage 4: inFromBottomCentre */
.home-animation--4 img {
  transform: translate(-50%, 100%);
  animation: inFromBottomCentre 0.4s 0.5s linear forwards;
}

/* Stage 5: dog-phone slides up, thumbs slides in from right */
.home-animation--5 .dog-phone {
  transform: translateY(100%);
  animation: inFromBottom 0.4s 1s linear forwards;
}
.home-animation--5 .thumbs {
  transform: translateX(100%);
  animation: inFromRight 0.8s 0.5s linear forwards;
}

/* Stage 6: dancing-cat slides up, bulldog fades in */
.home-animation--6 .dancing-cat {
  transform: translateY(100%);
  animation: inFromBottom 0.2s linear forwards;
}
.home-animation--6 .bulldog {
  opacity: 0;
  animation: fadeIn 0.4s 1s linear forwards;
}

/* Stage 7: cat wiggles, plane flies across */
.home-animation--7 > img {
  animation: wiggle 0.2s linear infinite alternate;
}

/* Stage 9: pointing hand bounces */
.home-animation--9 .pointing {
  animation: bounce 0.3s linear infinite alternate;
}

/* centering helpers */
.center-x { transform: translateX(-50%); }
.center-y { transform: translateY(-50%); }
.center-xy { transform: translate(-50%, -50%); }

.content-block {
  display: table; width: 100%; height: 100%; position: relative;
}
.content-block__inner {
  display: table-cell; width: 100%; vertical-align: middle; padding-bottom: 8em;
}
#output {
  text-align: justify; position: relative; width: 100%;
  max-width: 67em; margin: 0 auto; padding: 0 7em; box-sizing: border-box;
}
#output > span {
  position: absolute; top: 0; left: 7em; width: calc(100% - 14em);
}
#output .red { color: red; }
#output a { text-decoration: underline; }
#output strong { font-weight: 700; }
#output .size-guide { visibility: hidden; padding: 0; }

.slider-wrap {
  position: fixed; bottom: 0; left: 0; width: 100%; z-index: 20;
  padding: 2em 4em 2em; background: black; box-sizing: border-box;
}
.slider-track {
  position: relative; width: 100%; height: 2px;
  background: #333; border-radius: 1em; cursor: pointer;
}
.slider-fill {
  position: absolute; top: 0; left: 0; height: 100%;
  background: #ccc; border-radius: 1em;
}
.slider-handle {
  position: absolute; top: -0.5em; width: 1em; height: 1em;
  background: #fff; border: 1px solid #ccc; border-radius: 50%;
  transform: translateX(-50%); cursor: pointer;
  box-shadow: 0 0 1em rgba(0, 0, 0, 0.5); transition: box-shadow 0.15s;
}
.slider-handle:hover { box-shadow: 0 0 1.5em rgba(0, 0, 0, 0.6); }
.slider-handle:active { background: #eee; box-shadow: 0 0 0.2em rgba(0, 0, 0, 0.5); }
.slider__scale {
  padding: 1em 0 0; font-size: 1.1em;
  font-family: 'Georgia', serif; font-style: italic; color: rgba(255,255,255,0.5);
}
.slider__scale span:nth-child(2) { float: right; }

@media (max-width: 640px) {
  #output { padding: 0 3em; }
  #output > span { left: 3em; width: calc(100% - 6em); }
  .slider-wrap { padding: 2em 3em 2em; }
}
@media (max-width: 500px) {
  .back-nav { padding: 14px 20px; }
}
</style>

<style>
/* Stage 1-2 keyframes */
@keyframes stickerShow {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Stage 3 keyframes */
@keyframes inFromTop {
  from { transform: translate(-50%, -100%); }
  to { transform: translate(-50%, 0%); }
}

/* Stage 4 keyframes */
@keyframes inFromBottomCentre {
  from { transform: translate(-50%, 100%); }
  to { transform: translate(-50%, 0%); }
}

/* Stage 5/6 keyframes */
@keyframes inFromBottom {
  from { transform: translateY(100%); }
  to { transform: translateY(0%); }
}
@keyframes inFromRight {
  from { transform: translateX(100%); }
  to { transform: translateY(0%); }
}

/* Stage 6 keyframes */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Stage 7 keyframes */
@keyframes wiggle {
  from { transform: rotate(-4deg) translateY(5%); }
  to { transform: rotate(4deg) translateY(5%); }
}
.animation__plane {
  position: fixed;
  top: 6em; left: 0; width: 100%; height: calc(100% - 6em);
  transform: translateX(0); z-index: -1;
}
.animation__plane img {
  transform: translate(100%, -50%);
}
.home-animation--7 .animation__plane {
  animation: flyBy 3s linear infinite reverse;
}
.home-animation--7 .animation__plane img {
  animation: flyByChild 3s linear infinite reverse;
}

/* Stage 8 keyframes */
.animation__dog-skateboard {
  position: fixed;
  top: 0; left: 0; width: 100%; height: 100%;
  transform: translateX(0);
}
.animation__dog-skateboard img {
  transform: translate(100%, -50%);
}
.home-animation--8 .animation__dog-skateboard {
  animation: flyBy 4s linear infinite;
}
.home-animation--8 .animation__dog-skateboard img {
  animation: flyByChild 4s linear infinite;
}

@keyframes flyBy {
  from { transform: translateX(0); }
  90% { transform: translateX(-100%); }
  to { transform: translateX(-100%); }
}
@keyframes flyByChild {
  from { transform: translate(100%, -50%); }
  90% { transform: translate(0%, -50%); }
  to { transform: translate(0%, -50%); }
}

/* Stage 9 keyframes */
@keyframes bounce {
  from { transform: translate(-40%, -20%); }
  to { transform: translate(-50%, 0); }
}

/* Explosions */
.home-animation--8__explosions {
  position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: -1;
}
.home-animation--8__explosion {
  opacity: 0;
  animation: fadeIn 0.4s linear forwards;
}
</style>
