# 蓝桉互娱官网改版 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将现有静态主播招募页改成品牌叙事型蓝桉互娱官网，使用真实 Logo、9 位准确主播姓名、无虚假曝光数据，并突出直播复盘 80/20 服务方法。

**Architecture:** 保持现有原生 HTML + CSS + JavaScript + `data/streamers.js` 的静态架构，不引入框架或构建工具。页面结构由 `index.html` 负责内容区块，`styles.css` 负责品牌化视觉与响应式布局，`app.js` 负责主播列表、安全链接状态、滚动动效和 CTA 状态，主播数据集中在 `data/streamers.js`。

**Tech Stack:** HTML5、CSS3、原生 JavaScript、SVG/CSS 背景资源、用户提供的 JPG Logo。

---

### Task 1: 处理真实 Logo 素材

**Files:**
- Create: `/Users/macbook/Desktop/蓝岸互娱官网/assets/lananhuyu-logo.jpg`
- Modify: `/Users/macbook/Desktop/蓝岸互娱官网/index.html`

- [ ] **Step 1: 从用户素材创建可用于网页的 Logo 文件**

将 `/Users/macbook/Desktop/243f65d4518874b3664a0f91330856a5.jpg` 处理为 `assets/lananhuyu-logo.jpg` 与 `assets/lananhuyu-mark.jpg`，保留原始蓝色图形和英文“LANANHUYU”，页面中文字统一使用“蓝桉互娱”。

- [ ] **Step 2: 在页面 Logo 引用中使用真实素材**

将顶栏、首屏和页脚现有 `assets/logo.svg` 引用替换为 `assets/lananhuyu-logo.jpg`，并给首屏包裹一层 `.brand-lockup`，让白底图片在深海背景上保持可读。

- [ ] **Step 3: 检查素材路径**

运行：

```bash
test -s /Users/macbook/Desktop/蓝岸互娱官网/assets/lananhuyu-logo.jpg
```

预期：命令成功退出，文件存在且非空。

### Task 2: 更新主播数据与安全链接状态

**Files:**
- Modify: `/Users/macbook/Desktop/蓝岸互娱官网/data/streamers.js`
- Modify: `/Users/macbook/Desktop/蓝岸互娱官网/assets/app.js`

- [ ] **Step 1: 把主播数据替换为准确姓名顺序**

使用以下顺序重建 `window.STREAMERS`：

```js
[
  { name: '旧雨', tag: '主播', douyinUrl: '', hue: 205 },
  { name: '激激', tag: '主播', douyinUrl: '', hue: 218 },
  { name: '达令', tag: '主播', douyinUrl: '', hue: 232 },
  { name: '晔冬', tag: '主播', douyinUrl: '', hue: 198 },
  { name: '西巴老马', tag: '主播', douyinUrl: '', hue: 244 },
  { name: '小土豆', tag: '主播', douyinUrl: '', hue: 190 },
  { name: '狼颜知己', tag: '主播', douyinUrl: '', hue: 224 },
  { name: '浚蓝君', tag: '主播', douyinUrl: '', hue: 210 },
  { name: '所有美好的故事', tag: '主播', douyinUrl: '', hue: 236 },
]
```

不要给没有提供的 ID 生成猜测 URL；`douyinUrl` 为空代表等待真实链接。

- [ ] **Step 2: 修改渲染逻辑以支持无链接状态**

将卡片渲染改为只使用 `name`、`tag`、`douyinUrl`、`hue`。当 `douyinUrl` 匹配真实 `https://www.douyin.com/user/...` 时渲染新窗口链接；为空或不合法时渲染带 `aria-disabled="true"` 的 `<span>`，文字为“主页链接待补充”，不使用 `#`，不弹出示例数据警告。

- [ ] **Step 3: 清理示例数据与假联系方式**

将 `SITE_CONFIG.demoMode` 设为 `false`；将 `wechat` 设为空字符串；将 `icp` 设为空字符串，避免页面显示未经确认的示例信息。公司主体保留为 `深圳市蓝桉互娱文化传媒有限公司`，因为它已存在于现有项目配置中。

- [ ] **Step 4: 运行 JavaScript 语法检查**

运行：

```bash
node --check /Users/macbook/Desktop/蓝岸互娱官网/data/streamers.js
node --check /Users/macbook/Desktop/蓝岸互娱官网/assets/app.js
```

预期：两个命令均无输出并成功退出。

### Task 3: 重组单页内容

**Files:**
- Modify: `/Users/macbook/Desktop/蓝岸互娱官网/index.html`

- [ ] **Step 1: 重写页面元信息和导航**

把页面标题改为“蓝桉互娱｜二次元主播成长与招募”，描述改为说明主播成长、直播复盘和合作入口；顶栏保留真实 Logo、`主播矩阵`、`核心能力`、`入驻流程` 锚点与 `我要入驻` CTA。

- [ ] **Step 2: 重写品牌首屏**

首屏使用品牌叙事型文案：

```text
让喜欢的内容，被更多人看见。
蓝桉互娱，专注抖音二次元主播成长与内容陪伴。
从开播定位到每场直播复盘，把下一步做得更清楚。
```

保留两个 CTA：`看看主播矩阵` 与 `了解入驻流程`，并移除未经确认的赛道统计式说明。

- [ ] **Step 3: 删除虚假统计区，加入事实边界说明**

删除现有 2019、180+、3.6 万+、40+ 数据条。加入一条简洁说明：“页面只展示已确认的合作信息；具体合作内容以实际沟通为准。”

- [ ] **Step 4: 调整主播区结构**

标题改为“正在陪伴的主播”，说明文字改为“按姓名进入对应主页，真实抖音 ID 补齐后即可直接跳转。”，保留 `#streamers` 锚点和 `#streamerGrid` 容器，删除“数据自己会说话”等粉丝量暗示。

- [ ] **Step 5: 重组能力与 80/20 区块**

能力区包含：`孵化体系`、`直播复盘`、`流量机制辅导`、`剪辑与商务辅助`。直播复盘为主卡，明确“每场直播复盘”和“解决约 80% 的直播能力”；流量文案只说依据抖音算法机制与推流机制进行内容与开播策略优化，不声称内部推流。

- [ ] **Step 6: 重写 CTA 与页脚**

入驻区改为三步说明：提交赛道与开播情况、运营沟通方向、开始带复盘的直播。未配置联系方式时，显示“联系方式待补充”，不展示假二维码、不复制假微信号。页脚 ICP 为空时只显示公司主体，不显示占位备案号。

### Task 4: 重做品牌化响应式样式

**Files:**
- Modify: `/Users/macbook/Desktop/蓝岸互娱官网/assets/styles.css`

- [ ] **Step 1: 调整颜色、字体与布局变量**

以 Logo 蓝为唯一强调色，保留深海蓝底和冷白文字，降低紫色与多层渐变的使用。桌面内容最大宽度保持 1120px，移动端左右内边距保持 20px，标题使用 `clamp()` 并设置 `text-wrap: balance`，避免手机溢出。

- [ ] **Step 2: 添加 Logo 白底牌与首屏视觉层级**

新增 `.brand-lockup`、`.nav-logo`、`.hero-logo` 的图片容器样式，对真实 JPG 的大留白使用固定比例容器与 `object-fit: contain`，保证中文和英文清晰可见。

- [ ] **Step 3: 将主播区改为 3×3 网格与移动端列表**

桌面端使用 `repeat(3, minmax(0, 1fr))`，卡片只突出姓名和主页动作；移动端使用单列或横向滚动但不隐藏后续主播。补充 `aria-disabled` 链接态、hover/focus-visible 样式。

- [ ] **Step 4: 重新设计能力区与 80/20 视觉**

四能力块使用一个主卡 + 三个辅助块；比例条表达服务方法而不是经营数据。删除原先重复的紫色渐变与过度玻璃化，保留轻微边框、蓝色光晕和纹理背景。

- [ ] **Step 5: 完成可访问性与动效降级**

所有交互元素保留可见焦点态；图片添加准确 `alt`；`prefers-reduced-motion: reduce` 下关闭入场和悬浮动画。按钮和禁用态对比度满足普通正文可读性。

### Task 5: 页面验证与修正

**Files:**
- Modify: `/Users/macbook/Desktop/蓝岸互娱官网/index.html`
- Modify: `/Users/macbook/Desktop/蓝岸互娱官网/assets/styles.css`
- Modify: `/Users/macbook/Desktop/蓝岸互娱官网/assets/app.js`
- Modify: `/Users/macbook/Desktop/蓝岸互娱官网/data/streamers.js`

- [ ] **Step 1: 检查关键内容不再出现**

运行：

```bash
rg -n '180|3\.6|40\+|粉丝|REPLACE_ME|lanan_hire|粤ICP备00000000' /Users/macbook/Desktop/蓝岸互娱官网/index.html /Users/macbook/Desktop/蓝岸互娱官网/assets /Users/macbook/Desktop/蓝岸互娱官网/data || true
```

预期：页面实现文件中不出现虚假粉丝统计、占位抖音链接、假微信号或占位 ICP；“粉丝”不应再出现在可见页面文案中。

- [ ] **Step 2: 用本地浏览器检查桌面端**

打开 `http://localhost:62476/index.html`，确认 Logo、首屏、9 个主播名字、能力区和入驻 CTA 都能正常显示；通过页面 DOM 检查 `.scard` 数量为 9，且第一个卡片文本包含“旧雨”。

- [ ] **Step 3: 用手机宽度检查响应式布局**

将浏览器 viewport 设为约 390×844，检查没有横向滚动；确认 9 个主播仍可访问，长名字“所有美好的故事”不会溢出，吸底 CTA 不遮挡入驻区内容。

- [ ] **Step 4: 检查控制台与脚本行为**

读取浏览器控制台日志，确认没有加载错误或 JavaScript 异常；点击未配置的主播主页按钮，确认不会导航或弹出错误提示；点击锚点 CTA，确认页面滚动到对应区块。

- [ ] **Step 5: 做最终源码检查**

运行：

```bash
node --check /Users/macbook/Desktop/蓝岸互娱官网/assets/app.js
node --check /Users/macbook/Desktop/蓝岸互娱官网/data/streamers.js
test -s /Users/macbook/Desktop/蓝岸互娱官网/assets/lananhuyu-logo.jpg
```

预期：所有命令成功退出；页面以当前素材目录直接打开时仍能加载本地 Logo、CSS、背景和脚本。

> 该素材目录不是 Git 仓库，因此不添加 git commit 步骤；改动通过文件链接和浏览器验证交付。
