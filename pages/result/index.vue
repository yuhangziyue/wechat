<template>
  <view class="content">
    <view class="trophy" aria-label="trophy">🏆</view>
    <view class="score-card"></view>
    <view class="score">你的总分：{{ score }}</view>
    <view class="reward-btn" @tap="watchAdForReward">
      观看广告获取奖励 🎁
    </view>
    <view class="start" @tap="startGame">
      {{ title }}
    </view>
  </view>
</template>
<script>
import { createRewardAd, playRewardAd } from "@/utils/ad.js";

export default {
  data() {
    return {
      score: 0,
      title: "重新挑战",
      rewardAd: null, // 激励式视频广告实例
    };
  },
  onShow() {
    const val = uni.getStorageSync("score");
    this.score = typeof val === "number" ? val : parseInt(val, 10) || 0;

    // 创建激励式视频广告实例
    // #ifdef MP-WEIXIN
    this.rewardAd = createRewardAd(
      () => {
        // 用户看完广告，给予奖励
        this.giveReward();
      },
      (err) => {
        console.error("激励视频广告错误", err);
        uni.showToast({
          title: "广告加载失败，请稍后重试",
          icon: "none",
        });
      },
    );
    // #endif
  },
  onUnload() {
    // 页面卸载时销毁广告
    if (this.rewardAd) {
      this.rewardAd.destroy();
    }
  },
  methods: {
    startGame() {
      uni.redirectTo({
        url: "/pages/play/index",
      });
    },
    // 观看广告获取奖励
    watchAdForReward() {
      // #ifdef MP-WEIXIN
      playRewardAd(this.rewardAd);
      // #endif

      // #ifndef MP-WEIXIN
      uni.showToast({
        title: "当前环境不支持广告",
        icon: "none",
      });
      // #endif
    },
    // 给予奖励
    giveReward() {
      // 增加分数
      this.score += 10;
      uni.setStorageSync("score", this.score);

      uni.showToast({
        title: "恭喜获得10分奖励！",
        icon: "success",
        duration: 2000,
      });
    },
  },
};
</script>
<style scoped>
.start {
  position: absolute;
  top: 75%;
  left: 50%;
  transform: translate(-50%, -50%);
  min-width: 420rpx;
  height: 96rpx;
  padding: 0 36rpx;
  border-radius: 9999rpx;
  background: linear-gradient(135deg, #ff8a00 0%, #ff3d77 50%, #6a5af9 100%);
  color: #ffffff;
  font-size: 34rpx;
  font-weight: 700;
  letter-spacing: 2rpx;
  text-align: center;
  line-height: 96rpx;
  box-shadow: 0 10rpx 24rpx rgba(106, 90, 249, 0.45),
    0 0 18rpx rgba(255, 61, 119, 0.5);
  text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.25);
  z-index: 2;
  overflow: hidden;
  animation: breath 2.2s ease-in-out infinite;
}
.start:active {
  transform: translate(-50%, -50%) scale(0.98);
  box-shadow: 0 6rpx 16rpx rgba(106, 90, 249, 0.4),
    0 0 12rpx rgba(255, 61, 119, 0.45);
}
.start::after {
  content: "";
  position: absolute;
  left: -20%;
  top: -20%;
  width: 60%;
  height: 140%;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.35) 50%,
    rgba(255, 255, 255, 0) 100%
  );
  transform: skewX(-20deg);
  animation: shine 3.2s ease-in-out infinite;
}
.reward-btn {
  position: absolute;
  top: 60%;
  left: 50%;
  transform: translate(-50%, -50%);
  min-width: 380rpx;
  height: 80rpx;
  padding: 0 32rpx;
  border-radius: 9999rpx;
  background: linear-gradient(135deg, #ffe259 0%, #ff6b6b 50%, #ee5a6f 100%);
  color: #ffffff;
  font-size: 28rpx;
  font-weight: 600;
  letter-spacing: 2rpx;
  text-align: center;
  line-height: 80rpx;
  box-shadow: 0 8rpx 20rpx rgba(238, 90, 111, 0.4),
    0 0 16rpx rgba(255, 107, 107, 0.4);
  text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.2);
  z-index: 2;
  overflow: hidden;
  animation: rewardPulse 2.5s ease-in-out infinite;
}
.reward-btn:active {
  transform: translate(-50%, -50%) scale(0.98);
  box-shadow: 0 6rpx 16rpx rgba(238, 90, 111, 0.35),
    0 0 12rpx rgba(255, 107, 107, 0.35);
}
@keyframes rewardPulse {
  0%,
  100% {
    box-shadow: 0 8rpx 20rpx rgba(238, 90, 111, 0.4),
      0 0 16rpx rgba(255, 107, 107, 0.4);
  }
  50% {
    box-shadow: 0 12rpx 28rpx rgba(238, 90, 111, 0.5),
      0 0 24rpx rgba(255, 107, 107, 0.5);
  }
}
.trophy {
  position: absolute;
  left: 50%;
  top: 25%;
  transform: translateX(-50%);
  z-index: 2;
  font-size: 150rpx;
  text-shadow: 0 10rpx 24rpx rgba(255, 209, 0, 0.4),
    0 6rpx 14rpx rgba(255, 140, 0, 0.35);
  animation: floatY 3s ease-in-out infinite;
}
.score-card {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 70%;
  padding: 40rpx 24rpx;
  border-radius: 28rpx;
  background: rgba(255, 255, 255, 0.12);
  box-shadow: 0 12rpx 30rpx rgba(0, 0, 0, 0.35),
    inset 0 0 0 1rpx rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(8rpx);
  z-index: 1;
}
.score {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 2;
  padding: 20rpx 10rpx;
  font-size: 46rpx;
  font-weight: 900;
  letter-spacing: 4rpx;
  color: transparent;
  background-image: linear-gradient(
    135deg,
    #ffe259 0%,
    #ff3d77 50%,
    #6a5af9 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  text-shadow: 0 6rpx 18rpx rgba(255, 61, 119, 0.35),
    0 4rpx 14rpx rgba(106, 90, 249, 0.35);
  filter: drop-shadow(0 6rpx 18rpx rgba(0, 0, 0, 0.25));
  animation: popPulse 2.4s ease-in-out infinite;
}
/* 纯色渐变背景替代图片背景 */
.content {
  background: linear-gradient(
    45deg,
    #0b1a4a 0%,
    #1b3b8a 20%,
    #3a2f8f 40%,
    #8a1b4a 60%,
    #c31432 80%,
    #ff512f 100%
  );
  background-size: 400% 400%;
  animation: bgShift 12s ease-in-out infinite;
}
@keyframes floatY {
  0% {
    transform: translateX(-50%) translateY(0);
  }
  50% {
    transform: translateX(-50%) translateY(-10rpx);
  }
  100% {
    transform: translateX(-50%) translateY(0);
  }
}
@keyframes popPulse {
  0% {
    transform: translate(-50%, -50%) scale(1);
  }
  50% {
    transform: translate(-50%, -50%) scale(1.05);
  }
  100% {
    transform: translate(-50%, -50%) scale(1);
  }
}
@keyframes bgShift {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}
.content {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  flex: 1;
  background: linear-gradient(
    45deg,
    #0b1a4a 0%,
    #1b3b8a 20%,
    #3a2f8f 40%,
    #8a1b4a 60%,
    #c31432 80%,
    #ff512f 100%
  );
  background-size: 400% 400%;
  animation: bgShift 12s ease-in-out infinite;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
</style>
