# 蓝桉互娱官网

这是蓝桉互娱二次元板块的静态官网，直接打开 `index.html` 即可预览，不需要安装依赖。

## 修改主播信息

主播名单集中在 `data/streamers.js`。每一条数据里：

```js
{
  name: '旧雨',
  tag: '主播',
  avatar: 'assets/avatars/01.png',
  douyinUrl: 'https://www.douyin.com/user/真实ID',
  hue: 205,
}
```

- `name` 是主播姓名，必须和对应的抖音主页保持一一对应。
- `avatar` 是按头像文件夹编号接入的主播头像，编号和主播卡片顺序一一对应。
- `douyinUrl` 只有拿到真实主页 ID 后再填写。留空时页面会显示“主页链接待补充”，不会生成猜测链接。
- 当前名单顺序为：旧雨、达令、晔冬、澈澈、西巴老马、小土豆、狼颜知己、淡蓝君、所有美好的故事。

## 修改联系方式

在 `SITE_CONFIG` 中填写真实微信号后，入驻区的“联系运营”按钮会复制微信号；没有填写时会显示“联系方式待补充”。二维码需要真实素材后再接入。

```js
wechat: '真实微信号',
```

## Logo 与素材

- `assets/lananhuyu-logo.jpg` 是用户提供并裁切留白后的真实公司 Logo 原图。
- `assets/lananhuyu-mark.jpg` 是从 Logo 中裁出的蓝色图形，用于和页面中的“蓝桉互娱”字标组合显示。
- `assets/avatars/01.png` 到 `assets/avatars/09.png` 是按主播顺序接入的头像素材。
- `assets/bg-aurora.svg`、`assets/bg-grid.svg`、`assets/noise.svg` 和 `assets/divider-wave.svg` 是页面氛围素材。

## 本地预览

可以直接双击 `index.html`，也可以在当前目录启动一个静态服务器后访问 `index.html`。页面不依赖构建工具。

## 上线前检查

- 确认 9 位主播头像与主页对应关系。
- 补齐真实微信号或二维码。
- 确认公司主体和 ICP 信息后再加入页脚。
- 用手机在微信内置浏览器里检查一次锚点、外链和吸底按钮。
