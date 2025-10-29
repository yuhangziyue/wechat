/**
 * 小程序广告管理工具
 */

// Banner 广告配置
export const BANNER_AD_UNIT_ID = "adunit-your-banner-id-here";

// 激励式视频广告配置
export const REWARD_AD_UNIT_ID = "adunit-your-reward-id-here";

/**
 * 创建激励式视频广告
 * @param {Function} onRewarded 获得奖励回调
 * @param {Function} onError 错误回调
 * @returns {Object} 广告实例
 */
export function createRewardAd(onRewarded, onError) {
  // #ifdef MP-WEIXIN
  const rewardAd = wx.createRewardedVideoAd({
    adUnitId: REWARD_AD_UNIT_ID,
  });

  // 监听用户点击广告返回按钮
  rewardAd.onClose((res) => {
    if (res && res.isEnded) {
      // 正常播放结束，可以下发游戏奖励
      if (onRewarded) {
        onRewarded();
      }
    } else {
      // 播放中途退出，不下发游戏奖励
      uni.showToast({
        title: "看完视频才能获得奖励哦",
        icon: "none",
      });
    }
  });

  // 监听错误
  rewardAd.onError((err) => {
    console.error("激励视频广告加载失败", err);
    if (onError) {
      onError(err);
    }
  });

  return rewardAd;
  // #endif

  // #ifndef MP-WEIXIN
  // 非微信小程序环境
  return null;
  // #endif
}

/**
 * 播放激励式视频广告
 * @param {Object} rewardAd 广告实例
 */
export function playRewardAd(rewardAd) {
  // #ifdef MP-WEIXIN
  if (rewardAd) {
    rewardAd.show().catch((err) => {
      console.error("激励视频广告显示失败", err);
      // 加载失败的广告，下次 createRewardedVideoAd 的时候会自动重新拉取广告
      if (err.errCode !== 1004) {
        uni.showToast({
          title: "广告加载失败，请稍后重试",
          icon: "none",
        });
      }
    });
  }
  // #endif
}

/**
 * 创建插屏广告
 * @param {Function} onClose 关闭回调
 * @param {Function} onError 错误回调
 * @returns {Object} 广告实例
 */
export function createInterstitialAd(onClose, onError) {
  // #ifdef MP-WEIXIN
  const interstitialAd = wx.createInterstitialAd({
    adUnitId: "adunit-your-interstitial-id-here",
  });

  interstitialAd.onClose((res) => {
    if (onClose) {
      onClose(res);
    }
  });

  interstitialAd.onError((err) => {
    console.error("插屏广告加载失败", err);
    if (onError) {
      onError(err);
    }
  });

  return interstitialAd;
  // #endif

  // #ifndef MP-WEIXIN
  return null;
  // #endif
}

/**
 * 显示插屏广告
 * @param {Object} interstitialAd 广告实例
 */
export function showInterstitialAd(interstitialAd) {
  // #ifdef MP-WEIXIN
  if (interstitialAd) {
    interstitialAd.show().catch((err) => {
      console.error("插屏广告显示失败", err);
    });
  }
  // #endif
}
