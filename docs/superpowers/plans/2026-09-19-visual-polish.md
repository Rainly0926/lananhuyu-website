# 蓝桉互娱官网视觉精修 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在不改变业务数据的情况下完成官网的轻量高级感视觉精修并重新发布。

**Architecture:** 保持当前静态 HTML + vanilla CSS/JS 结构，只在 CSS 层增加品牌光晕、卡片层次、状态反馈和窄屏约束；通过现有契约测试及线上页面检查确认内容和交互没有回归。

**Tech Stack:** HTML, vanilla CSS, vanilla JavaScript, Node.js contract test, Vercel static deployment.

---

### Task 1: Add visual regression contract

**Files:**
- Modify: `/Users/macbook/Desktop/蓝桉互娱网站/tests/site-contract.mjs`

- [ ] **Step 1: Write assertions for the polish hooks**

Add `const styles = read('assets/styles.css');` and assert that the stylesheet contains the hero glow, streamer card highlight, focus-visible card state, and reduced-motion selector:

```js
assert.ok(styles.includes('.hero-brand::before'), '首屏品牌区必须有可控的视觉焦点');
assert.ok(styles.includes('.scard::before'), '主播卡片必须有轻量身份高光');
assert.ok(styles.includes('.scard:focus-within'), '主播卡片必须支持键盘聚焦反馈');
assert.ok(styles.includes('@media (prefers-reduced-motion: reduce)'), '视觉动效必须提供减少动态降级');
```

- [ ] **Step 2: Run `node tests/site-contract.mjs` and confirm it fails on the missing polish hooks.**

### Task 2: Apply the visual polish in the existing stylesheet

**Files:**
- Modify: `/Users/macbook/Desktop/蓝桉互娱网站/assets/styles.css`

- [ ] **Step 1: Add the hero brand focus**

Make `.hero-brand` positioned, add a low-opacity radial focus behind it, and add a clipped top sheen to `.brand-lockup`; keep the Logo asset and content unchanged.

- [ ] **Step 2: Add streamer card depth and states**

Make `.scard` positioned and clipped, add a subtle top border highlight and a tinted hover glow, add avatar image scale transition, and add `:focus-within` border/translate feedback. Keep the existing `prefers-reduced-motion` block disabling the transitions.

- [ ] **Step 3: Strengthen the featured review card**

Add a quiet inset edge and background radial focus to `.acard.featured`, style `.feature-stat` as a stronger visual endpoint, and keep the 80% text readable on mobile.

- [ ] **Step 4: Add spacing and narrow-screen safeguards**

Use `text-wrap: pretty` for long copy, slightly reduce the mobile card glow and maintain the two-column streamer matrix without horizontal overflow.

### Task 3: Verify and deploy

**Files:**
- Read: `/Users/macbook/Desktop/蓝桉互娱网站/index.html`
- Read: `/Users/macbook/Desktop/蓝桉互娱网站/data/streamers.js`
- Read: `/Users/macbook/Desktop/蓝桉互娱网站/assets/app.js`

- [ ] **Step 1: Run `node tests/site-contract.mjs`, `node --check assets/app.js`, and `node --check data/streamers.js`.**
- [ ] **Step 2: Deploy with `vercel deploy --prod --yes --scope carterthyias-projects`.**
- [ ] **Step 3: Open `https://lananyh0205.cn` in the browser at desktop and mobile widths. Confirm the page title, 9 streamer cards, all avatar images, no horizontal overflow, and the featured 80% review card.**
- [ ] **Step 4: Run `curl -fsSL 'https://lananyh0205.cn/?verify=20260919'` and confirm the deployed HTML still contains the required review, platform-rule, editing, event, and advertising copy.**
