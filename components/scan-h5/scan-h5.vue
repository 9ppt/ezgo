<template>
  <view class="scan-h5-container">
    <!-- 扫码预览区域 -->
    <div id="scanPreview" class="scan-preview"></div>
    <!-- 扫码框遮罩 -->
    <view class="scan-mask">
      <view class="scan-box">
        <view class="scan-line"></view>
      </view>
      <text class="scan-tip">请将二维码/条形码对准扫描框</text>
    </view>
    <!-- 关闭按钮 -->
    <view class="scan-close" @tap="handleClose">
      <image :src="pre_url + '/static/img/close.png'" mode="widthFix"></image>
    </view>
  </view>
</template>

<script>
import { BrowserMultiFormatReader } from '@zxing/browser';
var app = getApp();

export default {
  data() {
    return {
      pre_url: app.globalData.pre_url,
      codeReader: null, // 扫码实例
      isScanning: false // 扫码状态
    };
  },
  onShow() {
    // 页面显示时启动扫码
    this.startScan();
  },
  onHide() {
    // 页面隐藏时停止扫码
    this.stopScan();
  },
  onUnload() {
    // 页面销毁时释放资源
    this.stopScan();
  },
  methods: {
    // 启动 H5 扫码
    startScan() {
      const that = this;
      if (this.isScanning) return;

      // 初始化扫码实例
      this.codeReader = new BrowserMultiFormatReader();
      const videoContainer = document.getElementById('scanPreview');

      try {
        this.isScanning = true;
        // 调用摄像头并解析码
        this.codeReader.decodeFromVideoDevice(
          undefined, // 自动选择摄像头
          'scanPreview',
          (result) => {
            // 扫码成功：停止扫码 + 触发父组件回调 + 返回上一页
            this.stopScan();
            uni.$emit('scanH5Success', { result: result.text });
            uni.navigateBack();
          },
          (err) => {
            // 忽略普通识别错误（仅打印严重错误）
            if (!err.message.includes('No barcode detected')) {
              console.error('扫码错误：', err);
            }
          }
        );
      } catch (err) {
        this.isScanning = false;
        uni.showToast({
          title: '无法访问摄像头，请检查权限或使用HTTPS环境',
          icon: 'none'
        });
        uni.navigateBack();
      }
    },

    // 停止扫码（释放摄像头）
    stopScan() {
      if (this.codeReader) {
        this.codeReader.reset();
        this.codeReader = null;
      }
      this.isScanning = false;
    },

    // 关闭扫码页面
    handleClose() {
      this.stopScan();
      uni.navigateBack();
    }
  }
};
</script>

<style scoped>
.scan-h5-container {
  width: 100vw;
  height: 100vh;
  position: relative;
  background: #000;
}

.scan-preview {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
}

.scan-mask {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.scan-box {
  width: 60vw;
  height: 60vw;
  max-width: 300px;
  max-height: 300px;
  border: 2px solid #fff;
  position: relative;
  overflow: hidden;
}

.scan-line {
  width: 100%;
  height: 2px;
  background: #00ff00;
  position: absolute;
  top: 0;
  left: 0;
  animation: scanMove 2s linear infinite;
}

@keyframes scanMove {
  0% { top: 0; }
  100% { top: 100%; }
}

.scan-tip {
  color: #fff;
  font-size: 28rpx;
  margin-top: 40rpx;
}

.scan-close {
  position: absolute;
  top: 40rpx;
  right: 40rpx;
  z-index: 3;
  width: 60rpx;
  height: 60rpx;
}

.scan-close image {
  width: 100%;
  height: 100%;
}
</style>