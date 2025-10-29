<template>
  <view class="game content">
    <image
      :src="'/static/games/' + currentIndex + '.jpg'"
      class="gamepic"
    ></image>
    <view class="answer-bar">
      <input
        type="text"
        class="answer-input"
        v-model="answer"
        placeholder="输入你的答案"
        placeholder-style="color:#9aa0a6"
        confirm-type="done"
        @confirm="submitAnswer"
      />
      <button class="answer-submit" @tap="submitAnswer">提交</button>
    </view>
  </view>
</template>

<script>
import { createInterstitialAd, showInterstitialAd } from "@/utils/ad.js";

export default {
  data() {
    return {
      answers: [
        {
          answer: "公交车",
        },
        {
          answer: "汪峰",
        },
        {
          answer: "恋爱脑",
        },
        {
          answer: "吴京",
        },
        {
          answer: "毕加索",
        },
        {
          answer: "程咬金",
        },
        {
          answer: "高尔基",
        },
      ],
      currentIndex: 1,
      score: 0,
      gameMax: 7,
      answer: "",
      interstitialAd: null, // 插屏广告实例
    };
  },

  onLoad() {
    uni.setStorageSync("score", this.score);

    // 创建插屏广告实例
    // #ifdef MP-WEIXIN
    this.interstitialAd = createInterstitialAd(
      (res) => {
        console.log("插屏广告关闭", res);
      },
      (err) => {
        console.error("插屏广告错误", err);
      },
    );
    // #endif
  },

  onUnload() {
    // 页面卸载时销毁广告
    if (this.interstitialAd) {
      this.interstitialAd.destroy();
    }
  },
  methods: {
    submitAnswer() {
      const user = (this.answer || "").trim();
      if (!user) {
        uni.showToast({ title: "请输入答案", icon: "none" });
        return;
      }
      if (user === this.answers[this.currentIndex - 1].answer) {
        uni.showToast({ title: "回答正确", icon: "success" });
        this.score += 1;
        uni.setStorageSync("score", this.score);

        // 回答正确后显示插屏广告
        if (this.currentIndex % 3 === 0) {
          // 每3题显示一次插屏广告
          // #ifdef MP-WEIXIN
          showInterstitialAd(this.interstitialAd);
          // #endif
        }

        if (this.currentIndex < 7) {
          this.currentIndex++;
          this.answer = "";
        } else {
          uni.redirectTo({
            url: "/pages/result/index",
          });
        }
      } else {
        uni.showToast({ title: "回答错误", icon: "error" });

        // 回答错误后显示插屏广告
        if (this.currentIndex % 3 === 0) {
          // #ifdef MP-WEIXIN
          showInterstitialAd(this.interstitialAd);
          // #endif
        }

        if (this.currentIndex < 7) {
          this.currentIndex++;
          this.answer = "";
        } else {
          uni.redirectTo({
            url: "/pages/result/index",
          });
        }
      }
    },
  },
};
</script>
<style>
.answer-bar {
  position: absolute;
  left: 50%;
  bottom: 180rpx;
  transform: translateX(-50%);
  width: 80%;
  display: flex;
  align-items: center;
  background: #ffffff;
  border-radius: 20rpx;
  padding: 14rpx 14rpx 14rpx 24rpx;
  box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.35);
  z-index: 3;
}
.answer-input {
  flex: 1;
  height: 80rpx;
  line-height: 80rpx;
  font-size: 30rpx;
  color: #1f2330;
}
.answer-submit {
  margin-left: 16rpx;
  height: 80rpx;
  padding: 0 28rpx;
  border-radius: 16rpx;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: #ffffff;
  font-size: 28rpx;
  font-weight: 700;
  line-height: 80rpx;
  box-shadow: 0 8rpx 18rpx rgba(0, 242, 254, 0.35);
}
.answer-submit:active {
  transform: scale(0.98);
  box-shadow: 0 6rpx 14rpx rgba(0, 242, 254, 0.3);
}
.game {
  width: 100%;
  height: 100%;
  padding-top: 50px;
}
.gamepic {
  width: 200px;
  height: 300px;
  margin: 50px auto;
  position: absolute;
  top: 0;
  z-index: 2;
  left: 50%;
  transform: translateX(-50%);
}
/* 纯色渐变背景替代图片背景 */
.game {
  width: 100%;
  height: 100%;
  padding-top: 50px;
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
