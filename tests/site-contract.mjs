import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), 'utf8');

const index = read('index.html');
const data = read('data/streamers.js');
const app = read('assets/app.js');
const styles = read('assets/styles.css');

const expectedNames = ['旧雨', '达令', '晔冬', '澈澈', '西巴老马', '小土豆', '狼颜知己', '淡蓝君', '所有美好的故事', '乐崽喵', '绝区蛋'];

assert.match(index, /assets\/lananhuyu-mark\.jpg/, '页面必须使用真实 Logo 图形素材');
assert.ok(index.includes('蓝桉互娱') && !index.includes('蓝岸互娱'), '页面品牌名必须统一为蓝桉互娱');
assert.ok(!/180\+|3\.6万\+|40\+|粉丝/.test(index), '页面不能展示未经确认的曝光数据');
assert.ok(index.includes('直播复盘') && index.includes('80%'), '页面必须突出直播复盘 80% 核心能力');
assert.ok(index.includes('剪辑助理') && index.includes('赛事') && index.includes('广告'), '页面必须说明其余 20% 的商务辅助');
assert.ok(index.includes('帮助主播提升直播能力'), '流量机制说明必须落到提升主播直播能力');
assert.ok((index.includes('公会投流') || index.includes('公会偷流')) && index.includes('抖音限流') && index.includes('抖音推流'), '页面必须覆盖用户要求的流量传言说明');
assert.match(index, /assets\/wechat-qrcode\.jpg/, '页面必须展示真实微信二维码图片');
assert.ok(index.includes('以抖音官方规则和公告为准'), '涉及平台规则时必须引导以官方规则和公告为准');

for (const name of expectedNames) {
  assert.ok(data.includes(`name: '${name}'`), `主播名单缺少：${name}`);
}

assert.equal((data.match(/name: '/g) || []).length, expectedNames.length, '主播数量必须正好是 11 位');
assert.ok(data.includes('douyinUrl'), '主播数据必须把抖音链接作为独立字段');
assert.equal((data.match(/avatar: 'assets\/avatars\/\d{2}\.png'/g) || []).length, expectedNames.length, '每位主播必须配置对应头像');
for (let i = 1; i <= expectedNames.length; i += 1) {
  assert.ok(data.includes(`assets/avatars/${String(i).padStart(2, '0')}.png`), `缺少编号头像：${i}`);
}
assert.ok(data.includes('https://www.douyin.com/user/MS4wLjABAAAA9znWandRWvOfNJl03sycyqJ7wn86lrwORvob7eFxOeg0sN_lOxoccU3Nj4W8RCxl?from_tab_name=main'), '旧雨必须配置指定抖音主页');
assert.ok(data.includes('https://www.douyin.com/user/MS4wLjABAAAA6b4gLvicaVr90PJeUkwuR_7WLMPyBJJz0th-Z7tHVV4QuLS_KHrXp1_ZQuxkV5a4?from_tab_name=main'), '澈澈必须配置指定抖音主页');
assert.ok(data.includes('https://www.douyin.com/user/MS4wLjABAAAASCuKFvRProSJyUVIoFELYBNIrxZLGamWCa_zjn-xeWBfwWsWVCyxeI8_FNfeh7FU?from_tab_name=main'), '达令必须配置指定抖音主页');
assert.ok(data.includes('https://www.douyin.com/user/MS4wLjABAAAAB52MqCSJTNJOKwoRdW2oQ7jHJCW_M7MFnrNW4F5RGbfKXSo-gP3k4lQdGaPQ_USb?from_tab_name=main&vid=7683841790545235226'), '晔冬必须配置指定抖音主页');
assert.ok(data.includes('https://www.douyin.com/user/MS4wLjABAAAAjc9iBYbAywtEYXWkivWagx9XQx8Th_UOFl43SteOXdM?from_tab_name=main'), '西巴老马必须配置指定抖音主页');
assert.ok(data.includes('https://www.douyin.com/user/MS4wLjABAAAAJNJoJ9b9yCg2IcsGTdi7m_kEMmiJYGi37GuBNP4MuQ6DVEkADre_5C4hF6PYR-Nv?from_tab_name=main'), '小土豆必须配置指定抖音主页');
assert.ok(data.includes('https://www.douyin.com/user/MS4wLjABAAAA9klNarDqgqhk0B-j-MgQBLmhG8YUXlocZBdaDfAKxF8?from_tab_name=main'), '狼颜知己必须配置指定抖音主页');
assert.ok(data.includes('https://www.douyin.com/user/MS4wLjABAAAAuybatW8zT5YidurxFJBVsXZ8yNSEHNquKBh1gXhI_xw?from_tab_name=main'), '淡蓝君必须配置指定抖音主页');
assert.ok(data.includes('https://www.douyin.com/user/MS4wLjABAAAATiMc1e27EPmMPI1Ka6iL7dzwOBfJsmjl2OVAe1uZXf4Ni3GhAHofA3EXAjfIRwtn?from_tab_name=main'), '所有美好的故事必须配置指定抖音主页');
assert.ok(data.includes('https://www.douyin.com/user/MS4wLjABAAAAgdqk0B1mx9I44BNgiERusku482TAiy61Xta74IwM1GB7N0FneXKaTgtchV2gJhXk?from_tab_name=main'), '乐崽喵必须配置指定抖音主页');
assert.ok(data.includes('https://www.douyin.com/user/MS4wLjABAAAAYhVD9Y_rn1aaTQUlSpgrNNWp-wl4107sMd7HfFBVCyjE4XJj52jCWBjFiBJiRZzf?from_tab_name=main'), '绝区蛋必须配置指定抖音主页');

const expectedFans = {
  '旧雨': '9.1w+',
  '达令': '3.9w+',
  '晔冬': '3w+',
  '澈澈': '5.3w+',
  '西巴老马': '1.6w+',
  '小土豆': '1.5w+',
  '狼颜知己': '2.8w+',
  '淡蓝君': '3w+',
  '所有美好的故事': '1.9w+',
  '乐崽喵': '1w+',
  '绝区蛋': '4.7w+'
};
for (const [name, fans] of Object.entries(expectedFans)) {
  assert.ok(data.includes(`fans: '${fans}'`), `${name} 必须正确配置粉丝区间 ${fans}`);
}

assert.ok(data.includes('蓝桉互娱') && !data.includes('蓝岸互娱'), '配置里的品牌名必须统一为蓝桉互娱');
assert.ok(data.includes("company: '陕西省蓝桉互娱文化传媒有限公司'"), '公司名称必须显示为陕西省蓝桉互娱文化传媒有限公司');
assert.ok(data.includes("wechat: 'QH5204lx'"), '配置必须正确录入真实微信号 QH5204lx');
assert.ok(app.includes('aria-disabled'), '无链接主播必须有可访问的禁用状态');
assert.ok(app.includes('主页链接待补充'), '无真实 ID 时必须明确提示链接待补充');
assert.ok(app.includes('蓝桉互娱') && !app.includes('蓝岸互娱'), '脚本里的品牌名必须统一为蓝桉互娱');
assert.ok(app.includes('蓝桉互娱旗下主播'), '主播卡片副标题必须使用旗下主播文案');
assert.ok(!app.includes('data-placeholder'), '不能继续使用旧的示例链接弹窗逻辑');
assert.ok(styles.includes('.hero-brand::before'), '首屏品牌区必须有可控的视觉焦点');
assert.ok(styles.includes('.scard::before'), '主播卡片必须有轻量身份高光');
assert.ok(styles.includes('.scard:focus-within'), '主播卡片必须支持键盘聚焦反馈');
assert.ok(styles.includes('@media (prefers-reduced-motion: reduce)'), '视觉动效必须提供减少动态降级');
assert.ok(styles.includes('@media (max-width: 1100px)'), '中等宽度窗口必须有独立响应式断点');
assert.ok(styles.includes('.scard .btn { width: 100%; margin-top: auto; white-space: nowrap;'), '窄屏主播按钮不能拆词换行');
assert.ok(styles.includes('.hero-brand { position: relative; isolation: isolate; justify-self: center; width: min(100%, 330px); }'), '首屏品牌卡片必须为宽屏留出边界');
assert.ok(/\.nav-inner \{[\s\S]*gap: 18px;/.test(styles), '导航间距必须适配窄桌面窗口');
assert.ok(styles.includes('@keyframes aurora-drift'), '背景必须提供轻量氛围动效');
assert.ok(styles.includes('@keyframes ratio-fill'), '复盘能力进度条必须提供展开动效');
assert.ok(styles.includes('.acard.featured.in .feature-stat'), '核心直播复盘卡片必须在进入视野后强调 80% 信息');
assert.ok(app.includes('function playEntry'), '滚动入场效果必须由独立函数控制');
assert.ok(app.includes("matchMedia('(prefers-reduced-motion: reduce)')"), '脚本必须尊重系统减少动态效果设置');
assert.ok(index.includes('游戏孵化方向'), '页面必须包含游戏孵化方向板块');
assert.ok(!index.includes('合作品牌'), '页面不得出现“合作品牌”旧称谓');
assert.ok(data.includes('CORE_GAME_TRACKS') && data.includes('HONEYCOMB_GAMES'), '数据文件必须配置核心赛道与蜂巢矩阵');
assert.ok(data.includes("'鸣潮'") && data.includes("'崩坏：星穹铁道'") && data.includes("'绝区零'"), '核心赛道必须覆盖鸣潮、崩铁、绝区零');
assert.ok(fs.existsSync(path.join(root, 'assets/games/mingchao.svg')), '必须提供鸣潮专属矢量徽标');
assert.ok(fs.existsSync(path.join(root, 'assets/games/bengtie.svg')), '必须提供崩铁专属矢量徽标');
assert.ok(fs.existsSync(path.join(root, 'assets/games/juequling.svg')), '必须提供绝区零专属矢量徽标');
assert.ok(fs.existsSync(path.join(root, 'assets/games/lananhuyu_center.svg')), '必须提供蜂巢中心游戏孵化方向矢量徽标');
assert.ok(app.includes('renderGameTracks'), '脚本必须包含游戏孵化方向与蜂巢渲染逻辑');
assert.ok(styles.includes('.core-tracks-grid'), '样式必须包含三大核心赛道网格排版');
assert.ok(styles.includes('.honeycomb-section'), '样式必须包含P1蜂巢展陈矩阵样式');

console.log('site-contract: PASS');
