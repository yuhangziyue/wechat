<template>
  <view class="content">
    <view class="game">
      {{ game }}
    </view>
    <view class="start" @tap="startGame">
      {{ title }}
    </view>
    <!-- Banner 广告 -->
    <!-- #ifdef MP-WEIXIN -->
    <ad
      class="banner-ad"
      unit-id="adunit-your-banner-id-here"
      ad-type="banner"
      ad-theme="white"
      @error="onAdError"
    ></ad>
    <!-- #endif -->
  </view>
</template>

<script>
export default {
  data() {
    return {
      title: "开始挑战",
      game: "最强大脑",
    };
  },
  onLoad() {},
  methods: {
    startGame() {
      uni.redirectTo({
        url: "/pages/play/index",
      });
    },
    onAdError(e) {
      console.error("Banner广告加载失败", e);
    },
  },
};
</script>

<style>
.game {
  position: absolute;
  top: 18%;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  padding: 10rpx 24rpx;
  font-size: 64rpx;
  font-weight: 800;
  letter-spacing: 6rpx;
  color: #ffffff; /* fallback color */
  background-image: linear-gradient(
    90deg,
    #ffe259 0%,
    #ffa751 25%,
    #ff3d77 60%,
    #6a5af9 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  text-shadow: 0 6rpx 18rpx rgba(255, 61, 119, 0.35),
    0 2rpx 8rpx rgba(106, 90, 249, 0.35);
  filter: drop-shadow(0 4rpx 12rpx rgba(0, 0, 0, 0.25));
  animation: titleGlow 2.8s ease-in-out infinite;
}
.game::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -12rpx;
  transform: translateX(-50%);
  width: 60%;
  height: 8rpx;
  border-radius: 9999rpx;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0),
    rgba(255, 255, 255, 0.7),
    rgba(255, 255, 255, 0)
  );
  box-shadow: 0 4rpx 14rpx rgba(255, 255, 255, 0.45);
}
.logo {
  position: absolute;
  top: 20px;
  margin: 0 auto;
  z-index: 3;
}
.start {
  position: absolute;
  top: 50%;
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
/* 纯色渐变背景替代图片背景 */

@keyframes breath {
  0%,
  100% {
    box-shadow: 0 10rpx 24rpx rgba(106, 90, 249, 0.45),
      0 0 18rpx rgba(255, 61, 119, 0.5);
  }
  50% {
    box-shadow: 0 14rpx 36rpx rgba(106, 90, 249, 0.55),
      0 0 26rpx rgba(255, 61, 119, 0.6);
  }
}

@keyframes shine {
  0% {
    left: -20%;
  }
  100% {
    left: 120%;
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
.banner-ad {
  position: absolute;
  bottom: 20rpx;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  z-index: 1;
}

.text-area {
  display: flex;
  justify-content: center;
}

.title {
  font-size: 36rpx;
  color: #8f8f94;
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
</style>
