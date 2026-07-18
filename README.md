# Richard

煜奇同学的个人作品站 

## Tech Stack

- **Vue 3** + Composition API
- **TypeScript** 6.x
- **Vite** 8.x
- **Vue Router** 5.x
- **Pinia** 3.x
- **CSS** (BEM 命名, CSS Variables, 动画)

## Features

- Hero — 打字机效果 + 滚动引导
- About — 技能标签 + 眼睛跟随鼠标交互
- Projects — 工具/项目展示卡片
- Contact — GitHub / Email / B站 链接
- Scroll Reveal — 滚动渐入动画
- 响应式设计，适配移动端

## Project Structure

```
src/
├── assets/styles/      # CSS 变量、动画、全局样式
├── components/         # 可复用组件 (ScrollReveal, TypewriterText, Eyes, SkillTag...)
├── data/tools.json     # 项目/工具数据源
├── router/             # Vue Router 配置
├── views/              # 页面区块 (HeroSection, AboutSection, ToolsSection, ContactSection)
├── App.vue             # 根组件
└── main.ts             # 入口
```

## Getting Started

```sh
# 安装依赖
npm install

# 开发模式
npm run dev

# 类型检查 + 生产构建
npm run build

# 代码检查
npm run lint

# 格式化
npm run format
```

