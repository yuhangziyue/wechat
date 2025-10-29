# 小程序广告接入指南

## 📋 概述

本项目已集成小程序广告功能，包含以下广告类型：

1. **Banner 广告** - 首页底部显示
2. **激励式视频广告** - 结果页观看获得奖励
3. **插屏广告** - 游戏过程中阶段性显示

## 🔧 配置步骤

### 1. 获取广告单元 ID

登录微信公众平台 -> 广告主 -> 流量主 -> 创建新的广告单元：

- Banner 广告：创建原生广告 -> Banner 广告
- 激励式视频广告：创建激励式视频广告
- 插屏广告：创建插屏广告

### 2. 配置广告单元 ID

需要替换以下文件中的广告单元 ID：

#### `utils/ad.js`

```javascript
// 第6行
export const BANNER_AD_UNIT_ID = "adunit-your-banner-id-here";

// 第8行
export const REWARD_AD_UNIT_ID = "adunit-your-reward-id-here";
```

#### `pages/index/index.vue`

```vue
<!-- 第13行 -->
<ad unit-id="adunit-your-banner-id-here" ...></ad>
```

#### `pages/play/index.vue`

```javascript
// 第61行 - createInterstitialAd方法中
const interstitialAd = wx.createInterstitialAd({
  adUnitId: "adunit-your-interstitial-id-here",
});
```

## 📍 广告显示位置

### Banner 广告

- **位置**: 首页底部
- **文件**: `pages/index/index.vue`
- **显示时机**: 页面加载后自动显示

### 激励式视频广告

- **位置**: 结果页
- **文件**: `pages/result/index.vue`
- **显示时机**: 用户点击"观看广告获取奖励"按钮
- **奖励机制**: 观看完整视频奖励 10 分

### 插屏广告

- **位置**: 游戏页面
- **文件**: `pages/play/index.vue`
- **显示时机**: 每完成 3 道题目后显示一次

## 🛠️ 代码结构

```
项目根目录/
├── utils/
│   └── ad.js           # 广告管理工具
├── pages/
│   ├── index/
│   │   └── index.vue   # 首页（Banner广告）
│   ├── play/
│   │   └── index.vue   # 游戏页（插屏广告）
│   └── result/
│       └── index.vue   # 结果页（激励式视频广告）
└── manifest.json       # 小程序配置
```

## 🔍 主要功能

### `utils/ad.js` - 广告管理工具

提供以下核心方法：

1. **`createRewardAd(onRewarded, onError)`** - 创建激励式视频广告
2. **`playRewardAd(rewardAd)`** - 播放激励式视频广告
3. **`createInterstitialAd(onClose, onError)`** - 创建插屏广告
4. **`showInterstitialAd(interstitialAd)`** - 显示插屏广告

## ⚠️ 注意事项

1. **广告单元 ID 必须替换**: 代码中的占位符必须替换为实际的广告单元 ID
2. **测试环境**: 开发版小程序需要配置测试广告 ID
3. **广告回调**: 广告加载失败时有错误处理和提示
4. **生命周期管理**: 页面卸载时会自动销毁广告实例
5. **条件编译**: 使用 `#ifdef MP-WEIXIN` 确保广告代码仅在微信小程序环境运行

## 📝 微信小程序广告规范

- 单个小程序可使用广告位数量：10 个
- Banner 广告尺寸：750\*任意高度
- 插屏广告尺寸：750\*1334
- 激励式视频广告：15-60 秒

## 🚀 开发调试

1. 在微信开发者工具中预览
2. 使用测试广告 ID 验证功能
3. 正式发布前需审核通过

## 📞 支持

如有问题，请参考：

- [微信小程序广告组件](https://developers.weixin.qq.com/miniprogram/dev/component/ad.html)
- [uni-app 条件编译](https://uniapp.dcloud.net.cn/tutorial/platform.html)
