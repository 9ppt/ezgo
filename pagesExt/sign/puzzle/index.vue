<template>
  <view class="puzzle-verify" :style="{ width: canvasWidth + 'px' }">
    <!-- 验证画布容器 -->
    <view class="canvas-box" :style="{ width: canvasWidth + 'px', height: canvasHeight + 'px' }">
      <canvas 
        canvas-id="puzzleCanvas" 
        :style="{ width: canvasWidth + 'px', height: canvasHeight + 'px' }"
      ></canvas>
      <!-- 滑块 -->
      <view 
        class="slider" 
        :style="{ left: sliderLeft + 'px', top: sliderTop + 'px' }"
        @touchstart="handleTouchStart"
        @touchmove="handleTouchMove"
        @touchend="handleTouchEnd"
      >
        <view class="slider-icon">➤</view>
      </view>
    </view>
    <!-- 验证结果提示 -->
    <view class="result-tip" v-if="resultTip">{{ resultTip }}</view>
  </view>
</template>

<script>
export default {
  name: 'PuzzleVerify',
  props: {
    // 画布宽度（默认300px）
    canvasWidth: {
      type: Number,
      default: 300
    },
    // 画布高度（默认150px）
    canvasHeight: {
      type: Number,
      default: 150
    },
    // 验证成功回调
    onSuccess: {
      type: Function,
      default: () => {}
    },
    // 验证失败回调
    onFail: {
      type: Function,
      default: () => {}
    },
    // 验证图片地址（可传入自定义图片）
    imgUrl: {
      type: String,
      default: 'https://picsum.photos/300/150' // 随机图片接口
    }
  },
  data() {
    return {
      ctx: null, // canvas上下文
      gapX: 0, // 缺口X坐标
      gapY: 0, // 缺口Y坐标
      gapSize: 30, // 缺口大小
      sliderLeft: 0, // 滑块左偏移
      sliderTop: 0, // 滑块上偏移
      startX: 0, // 触摸起始X坐标
      resultTip: '', // 验证结果提示
      isVerifying: false // 是否正在验证
    }
  },
  mounted() {
    this.initCanvas()
  },
  methods: {
    // 初始化Canvas
    initCanvas() {
      // 获取canvas上下文
      this.ctx = uni.createCanvasContext('puzzleCanvas', this)
      // 重置状态
      this.resetState()
      // 加载图片并绘制
      this.loadImage()
    },

    // 重置状态
    resetState() {
      this.sliderLeft = 0
      this.resultTip = ''
      this.isVerifying = false
      // 随机生成缺口位置（避开边缘）
      this.gapX = Math.floor(Math.random() * (this.canvasWidth - this.gapSize * 3)) + this.gapSize * 2
      this.gapY = Math.floor(Math.random() * (this.canvasHeight - this.gapSize * 2)) + this.gapSize
      this.sliderTop = this.gapY
    },

    // 加载验证图片
    loadImage() {
      const that = this
      // 创建图片对象
      const img = new Image()
      img.src = this.imgUrl
      img.onload = function() {
        // 绘制背景图
        that.ctx.drawImage(
          img,
          0,
          0,
          img.width,
          img.height,
          0,
          0,
          that.canvasWidth,
          that.canvasHeight
        )
        // 绘制缺口
        that.drawGap()
        // 绘制Canvas
        that.ctx.draw()
      }
      img.onerror = function() {
        that.resultTip = '图片加载失败，请重试'
        // 加载失败时使用备用图片
        that.imgUrl = 'https://picsum.photos/300/150?random=' + Math.random()
        that.loadImage()
      }
    },

    // 绘制缺口
    drawGap() {
      // 保存当前绘图状态
      this.ctx.save()
      // 绘制缺口（圆形缺口）
      this.ctx.beginPath()
      this.ctx.arc(
        this.gapX,
        this.gapY,
        this.gapSize / 2,
        0,
        2 * Math.PI
      )
      this.ctx.fillStyle = 'rgba(255,255,255,0.7)'
      this.ctx.fill()
      // 绘制缺口边框
      this.ctx.beginPath()
      this.ctx.arc(
        this.gapX,
        this.gapY,
        this.gapSize / 2,
        0,
        2 * Math.PI
      )
      this.ctx.strokeStyle = '#ccc'
      this.ctx.stroke()
      // 恢复绘图状态
      this.ctx.restore()
    },

    // 触摸开始事件
    handleTouchStart(e) {
      if (this.isVerifying) return
      // 记录触摸起始位置
      this.startX = e.touches[0].clientX
      this.sliderLeft = this.sliderLeft || 0
    },

    // 触摸移动事件
    handleTouchMove(e) {
      if (this.isVerifying) return
      // 计算偏移量
      const moveX = e.touches[0].clientX - this.startX
      // 限制滑块移动范围
      if (moveX < 0) {
        this.sliderLeft = 0
      } else if (moveX > this.canvasWidth - this.gapSize) {
        this.sliderLeft = this.canvasWidth - this.gapSize
      } else {
        this.sliderLeft = moveX
      }
      // 实时绘制滑块位置
      this.drawSlider()
    },

    // 绘制滑块
    drawSlider() {
      // 重新绘制背景和缺口
      this.loadImage()
      // 绘制滑块覆盖的部分
      this.ctx.save()
      this.ctx.beginPath()
      this.ctx.arc(
        this.sliderLeft + this.gapSize / 2,
        this.gapY,
        this.gapSize / 2,
        0,
        2 * Math.PI
      )
      this.ctx.fillStyle = 'rgba(0,150,255,0.8)'
      this.ctx.fill()
      this.ctx.restore()
      // 绘制Canvas
      this.ctx.draw(true) // true表示保留上一次绘制
    },

    // 触摸结束事件（验证）
    handleTouchEnd() {
      if (this.isVerifying) return
      this.isVerifying = true
      // 计算误差（允许±5px的误差）
      const error = Math.abs(this.sliderLeft + this.gapSize / 2 - this.gapX)
      if (error <= 5) {
        // 验证成功
        this.resultTip = '验证成功'
        this.onSuccess()
        // 2秒后重置
        setTimeout(() => {
          this.initCanvas()
        }, 2000)
      } else {
        // 验证失败
        this.resultTip = '验证失败，请重试'
        this.onFail()
        // 1秒后重置滑块
        setTimeout(() => {
          this.sliderLeft = 0
          this.isVerifying = false
          this.drawSlider()
        }, 1000)
      }
    },

    // 手动刷新验证图
    refresh() {
      this.initCanvas()
    }
  }
}
</script>

<style scoped>
.puzzle-verify {
  margin: 20px auto;
}
.canvas-box {
  position: relative;
  border: 1px solid #eee;
  border-radius: 4px;
  overflow: hidden;
}
.slider {
  position: absolute;
  width: 40px;
  height: 40px;
  background: #fff;
  border-radius: 50%;
  box-shadow: 0 0 5px rgba(0,0,0,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: #666;
  cursor: pointer;
  z-index: 10;
  /* 禁止文本选中 */
  user-select: none;
  -webkit-user-select: none;
}
.slider-icon {
  transform: translateX(-1px);
}
.result-tip {
  text-align: center;
  margin-top: 10px;
  font-size: 14px;
}
.result-tip:nth-child(2) {
  color: #00b42a; /* 成功色 */
}
.result-tip:not(:nth-child(2)) {
  color: #f53f3f; /* 失败色 */
}
</style>