<template>
  <!-- 模板部分保持不变 -->
  <view class="container">
    <!-- 头部背景 -->
    <view class="header-bg">
      <view class="header-content">
        <view class="score-info">
          <text class="score-text">{{userinfo.score || 0}}</text>
          <text class="score-label">积分</text>
        </view>
        <view class="sign-record" @tap="gotoSignRecord">签到记录</view>
      </view>
      
      <!-- 滑块验证弹窗 -->
      <view class="slider-modal" v-if="showSlider">
        <view class="slider-box">
          <view class="slider-title">请完成滑块验证</view>
          <view class="slider-content">
            <!-- 验证背景图区域 -->
            <view class="puzzle-bg" :style="{backgroundImage: 'url(' + puzzleBgUrl + ')', height: puzzleHeight + 'px'}">
              <!-- 固定红色参照物（目标位置） -->
              <view class="puzzle-reference" :style="{left: targetLeft + 'px', top: targetTop + 'px', width: puzzleSize + 'px', height: puzzleSize + 'px'}"></view>
              <!-- 滑动验证框（初始在左侧） -->
              <view class="puzzle-block" :style="{left: (startBlockLeft + sliderWidth) + 'px', top: targetTop + 'px', width: puzzleSize + 'px', height: puzzleSize + 'px'}"></view>
            </view>
            
            <!-- 滑块轨道 -->
            <view class="slider-track" @touchstart="sliderStart" @touchmove="sliderMove" @touchend="sliderEnd">
              <view class="slider-progress" :style="{width: sliderWidth + 'px'}"></view>
              <view class="slider-btn" :style="{left: sliderWidth + 'px'}">
                <uni-icons type="arrowright" size="18" color="#fff"></uni-icons>
              </view>
            </view>
            
            <!-- 刷新按钮 -->
            <view class="slider-refresh" @tap="refreshSlider">
              <uni-icons type="refresh" size="16" color="#666"></uni-icons>
              <text class="refresh-text">刷新验证</text>
            </view>
          </view>
          
          <!-- 关闭按钮 -->
          <view class="slider-close" @tap="closeSlider">×</view>
        </view>
      </view>
    </view>

    <!-- 日期选择栏 -->
    <view class="date-bar">
      <view class="date-scroll">
        <view class="date-item" 
              v-for="(item, index) in dateList" 
              :key="index"
              :class="{active: item.date === currentDate}"
              @tap="switchDate(item.date)">
          <text class="date-text">{{item.month}}.{{item.day}}</text>
          <text class="week-text">{{item.week}}</text>
        </view>
      </view>
    </view>

    <!-- 签到排名 -->
    <view class="rank-section">
      <view class="section-title">— 签到排名 —</view>
      <view class="rank-list" v-if="list.length > 0">
        <view class="rank-item" v-for="(item, index) in list" :key="index">
          <view class="rank-num">{{index + 1}}</view>
          <view class="user-name">{{item.nickname}}</view>
          <view class="sign-days">连续签到 {{item.signtimeslx}} 天</view>
        </view>
      </view>
      <view class="empty-tip" v-else>暂无签到排名数据</view>
      <view class="more-btn" @tap="getPaiming" v-if="!nomore && list.length >=10">查看更多</view>
    </view>

    <!-- 签到规则 -->
    <view class="rule-section">
      <view class="section-title">— 签到规则 —</view>
      <view class="rule-content" v-if="signset.guize">
        <parse :content="signset.guize" />
      </view>
      <view class="empty-tip" v-else>暂无签到规则</view>
    </view>

    <!-- 加载/空状态 -->
    <loading v-if="loading"></loading>
    <view class="empty-page" v-if="isload && list.length === 0 && !loading">
      <text class="empty-text">暂无数据</text>
    </view>

    <!-- 底部导航 -->
    <dp-tabbar :opt="opt"></dp-tabbar>
    <popmsg ref="popmsg"></popmsg>
  </view>
</template>

<script>
const app = getApp();

export default {
  name: "SignInPage",
  components: {
    // 兼容uniapp组件引入
    parse: uni.requireNativePlugin('parse-plugin') || {},
    loading: uni.requireNativePlugin('loading-plugin') || {},
    dpTabbar: uni.requireNativePlugin('dp-tabbar') || {},
    popmsg: uni.requireNativePlugin('popmsg-plugin') || {}
  },
  data() {
    return {
      // 基础数据
      opt: {},
      loading: false,
      isload: false,
      userinfo: { score: 0 },
      signset: { guize: '' },
      list: [],
      nomore: false,
      pagenum: 1,
      isdoing: false,

      // 日期栏
      currentDate: '',
      dateList: [],

      // 滑块验证核心参数
      showSlider: true,          // 验证弹窗显示状态
      puzzleBgUrl: 'https://picsum.photos/300/150', // 验证背景图
      puzzleHeight: 150,         // 背景图高度
      puzzleSize: 30,            // 验证框尺寸
      targetLeft: 0,             // 红色参照物水平位置
      targetTop: 0,              // 红色参照物垂直位置
      startBlockLeft: 20,        // 验证框初始水平位置（左侧）
      sliderWidth: 0,            // 滑块滑动距离
      startX: 0,                 // 滑动起始X坐标
      verifyThreshold: 5,        // 验证误差阈值（像素）
    };
  },
  onLoad(options) {
    this.opt = app.getopts ? app.getopts(options) : options;
    this.initDateList();
    this.initSlider();
    this.getdata();
  },
  methods: {
    // ========== 日期栏初始化 ==========
    initDateList() {
      const now = new Date();
      this.currentDate = this.formatDate(now);
      const list = [];
      
      // 生成近6天日期（前4天 + 今天 + 明天）
      for (let i = -4; i <= 1; i++) {
        const date = new Date(now);
        date.setDate(now.getDate() + i);
        list.push({
          date: this.formatDate(date),
          month: (date.getMonth() + 1).toString().padStart(2, '0'),
          day: date.getDate().toString().padStart(2, '0'),
          week: ['日', '一', '二', '三', '四', '五', '六'][date.getDay()]
        });
      }
      this.dateList = list;
    },
    formatDate(date) {
      const year = date.getFullYear();
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const day = date.getDate().toString().padStart(2, '0');
      return `${year}-${month}-${day}`;
    },
    switchDate(date) {
      this.currentDate = date;
      // 可扩展：切换日期后刷新对应日期的签到数据
      // this.getdataByDate(date);
    },

    // ========== 滑块验证逻辑 ==========
    // 初始化滑块验证（核心：红框和验证框不重叠）
    initSlider() {
      // 1. 随机生成红色参照物位置（右侧区域）
      this.targetLeft = Math.floor(Math.random() * (250 - this.puzzleSize)) + 40;
      this.targetTop = Math.floor(Math.random() * (this.puzzleHeight - this.puzzleSize));
      
      // 2. 重置滑块状态
      this.sliderWidth = 0;
      
      // 3. 生成新背景图（避免缓存）
      const random = Math.floor(Math.random() * 10000);
      this.puzzleBgUrl = `https://picsum.photos/300/150?random=${random}`;
    },
    // 刷新验证
    refreshSlider() {
      uni.showToast({
        title: '刷新中...',
        icon: 'none',
        duration: 500
      });
      this.initSlider();
    },
    // 滑块开始滑动
    sliderStart(e) {
      this.startX = e.touches[0].clientX;
    },
    // 滑块滑动中
    sliderMove(e) {
      const moveX = e.touches[0].clientX - this.startX;
      // 背景图宽度 = 滑块框宽度（300px）
      // 最大滑动距离 = 背景图宽度 - 验证框初始左位置 - 验证框宽度
      const maxMove = 300 - this.startBlockLeft - this.puzzleSize;
      // 最小滑动距离 = 0（不能向左拖出轨道）
      const minMove = 0;

      // 限制滑动范围：在 [minMove, maxMove] 之间
      if (moveX >= minMove && moveX <= maxMove) {
        this.sliderWidth = moveX;
      }
    },
    // 滑块结束滑动（验证逻辑）
    sliderEnd() {
      const blockCurrentLeft = this.startBlockLeft + this.sliderWidth;
      // 验证框与红框重叠（误差范围内）
      if (Math.abs(blockCurrentLeft - this.targetLeft) <= this.verifyThreshold) {
        uni.showToast({
          title: '验证成功，签到完成',
          icon: 'success'
        });
        setTimeout(() => {
          this.showSlider = false;
          this.signin(); // 验证成功后执行签到
        }, 800);
      } else {
        // 1. 显示“请将验证框与红框对齐”提示
        uni.showToast({
          title: '请将验证框与红框对齐',
          icon: 'none',
          duration: 1000 // 提示显示1秒
        });
        // 2. 提示结束后，重置滑块到初始位置
        setTimeout(() => {
          this.sliderWidth = 0; // 滑块回到最左侧
        }, 1000);
      }
    },
    // 关闭验证弹窗
    closeSlider() {
      this.showSlider = false;
    },

    // ========== 业务逻辑 ==========
    // 签到接口
    signin() {
      if (this.isdoing) return;
      this.isdoing = true;
      
      // 模拟接口请求（实际项目替换为真实接口）
      setTimeout(() => {
        app.post ? app.post('ApiSign/signin', {}, (data) => {
          if (data.status === 1) {
            uni.showToast({
              title: `+${data.scoreadd}积分`,
              icon: 'success'
            });
            this.getdata(); // 刷新页面数据
          } else {
            uni.showToast({
              title: data.msg || '签到失败',
              icon: 'none'
            });
          }
          this.isdoing = false;
        }) : (() => {
          // 无app.post时的降级处理
          uni.showToast({
            title: '签到成功 +10积分',
            icon: 'success'
          });
          this.userinfo.score = Number(this.userinfo.score) + 10;
          this.isdoing = false;
        })();
      }, 500);
    },
    // 获取页面基础数据
    getdata() {
      this.loading = true;
      
      // 模拟接口请求（实际项目替换为真实接口）
      setTimeout(() => {
        app.get ? app.get('ApiSign/index', {}, (res) => {
          this.loading = false;
          this.isload = true;
          this.userinfo = res.userinfo || { score: 0 };
          this.signset = res.signset || { guize: '' };
          this.list = res.list || [];
        }) : (() => {
          // 无app.get时的降级处理
          this.loading = false;
          this.isload = true;
          this.userinfo = { score: 88 };
          this.signset = { guize: '<p>1. 每日签到可获得10积分</p><p>2. 连续签到7天额外奖励50积分</p>' };
          this.list = [
            { nickname: '用户1', signtimeslx: 15 },
            { nickname: '用户2', signtimeslx: 12 },
            { nickname: '用户3', signtimeslx: 8 },
          ];
        })();
      }, 800);
    },
    // 加载更多排名
    getPaiming() {
      if (this.nomore || this.isdoing) return;
      this.isdoing = true;
      this.pagenum++;
      this.loading = true;
      
      // 模拟接口请求
      setTimeout(() => {
        app.post ? app.post('ApiSign/getPaiming', { pagenum: this.pagenum }, (res) => {
          this.loading = false;
          this.isdoing = false;
          if (res.datalist && res.datalist.length > 0) {
            this.list = this.list.concat(res.datalist);
          } else {
            this.nomore = true;
            uni.showToast({
              title: '已加载全部数据',
              icon: 'none'
            });
          }
        }) : (() => {
          // 降级处理
          this.loading = false;
          this.isdoing = false;
          this.nomore = true;
          uni.showToast({
            title: '已加载全部数据',
            icon: 'none'
          });
        })();
      }, 500);
    },
    // 跳转签到记录
    gotoSignRecord() {
      app.goto ? app.goto('signrecord') : uni.navigateTo({ url: '/pages/signrecord/signrecord' });
    }
  }
};
</script>

<style scoped>
/* 全局样式 */
page {
  background: #f4f4f4;
  font-size: 28rpx;
}
.container {
  min-height: 100vh;
}

/* 头部样式 */
.header-bg {
  background: linear-gradient(135deg, #ff6b6b, #ff8e8e);
  padding: 60rpx 30rpx;
  position: relative;
  overflow: hidden;
}
.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.score-info {
  display: flex;
  flex-direction: column;
  color: #fff;
}
.score-text {
  font-size: 56rpx;
  font-weight: bold;
}
.score-label {
  font-size: 28rpx;
  margin-top: 8rpx;
}
.sign-record {
  color: #fff;
  font-size: 28rpx;
  padding: 10rpx 15rpx;
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 20rpx;
}

/* 日期栏样式 */
.date-bar {
  padding: 20rpx 20rpx;
  background: #fff;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}
.date-scroll {
  display: flex;
  align-items: center;
  overflow-x: auto;
  white-space: nowrap;
  padding-bottom: 10rpx;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.date-scroll::-webkit-scrollbar {
  display: none;
}
.date-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-right: 40rpx;
  padding: 15rpx 20rpx;
  border-radius: 12rpx;
  min-width: 90rpx;
  transition: all 0.3s ease;
}
.date-item.active {
  background: #ff6b6b;
  color: #fff;
  box-shadow: 0 4rpx 12rpx rgba(255, 107, 107, 0.3);
}
.date-text {
  font-size: 30rpx;
  font-weight: 600;
}
.week-text {
  font-size: 24rpx;
  margin-top: 6rpx;
}

/* 排名/规则区域 */
.rank-section, .rule-section {
  padding: 30rpx;
  background: #fff;
  margin-top: 20rpx;
  border-radius: 12rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  margin-left: 20rpx;
  margin-right: 20rpx;
}
.section-title {
  text-align: center;
  font-size: 32rpx;
  color: #656565;
  font-weight: bold;
  margin-bottom: 20rpx;
}
.rank-item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx dashed #eee;
}
.rank-item:last-child {
  border-bottom: none;
}
.rank-num {
  width: 40rpx;
  height: 40rpx;
  line-height: 40rpx;
  text-align: center;
  background: #ff6b6b;
  color: #fff;
  border-radius: 50%;
  margin-right: 20rpx;
  font-size: 24rpx;
}
.user-name {
  flex: 1;
  font-size: 30rpx;
  color: #333;
}
.sign-days {
  font-size: 28rpx;
  color: #666;
}
.more-btn {
  text-align: center;
  color: #ff6b6b;
  font-size: 28rpx;
  margin-top: 15rpx;
  padding: 10rpx 0;
}
.rule-content {
  line-height: 42rpx;
  color: #666;
  font-size: 28rpx;
}
.empty-tip, .empty-text {
  text-align: center;
  color: #999;
  font-size: 28rpx;
  padding: 30rpx 0;
}

/* 滑块验证样式 */
.slider-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  display: flex;
  align-items: center;
  justify-content: center;
}
.slider-box {
  width: 300px;
  background: #fff;
  border-radius: 10px;
  padding: 20px;
  position: relative;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
}
.slider-close {
  position: absolute;
  top: 10px;
  right: 10px;
  font-size: 20px;
  color: #999;
  width: 30px;
  height: 30px;
  line-height: 30px;
  text-align: center;
}
.slider-title {
  text-align: center;
  font-size: 16px;
  margin-bottom: 15px;
  color: #333;
}
.slider-content {
  width: 100%;
}
.puzzle-bg {
  width: 100%;
  position: relative;
  background-size: cover;
  background-position: center;
  border-radius: 5px;
  overflow: hidden;
}
/* 红色参照物 */
.puzzle-reference {
  position: absolute;
  background-color: rgba(255, 0, 0, 0.5);
  border: 1px solid #fff;
  box-sizing: border-box;
}
/* 滑动验证框 */
.puzzle-block {
  position: absolute;
  background-color: transparent;
  border: 2px solid #22c55e;
  box-sizing: border-box;
}

/* ========== 优化后的滑块轨道&按钮样式 ========== */
.slider-track {
  width: 100%;
  height: 44px; /* 加高轨道，提升交互体验 */
  background: #f0f0f0; /* 更柔和的轨道底色 */
  border-radius: 22px; /* 轨道圆角与高度匹配 */
  margin-top: 15px;
  position: relative;
  overflow: hidden; /* 防止进度条溢出 */
  box-shadow: inset 0 1px 3px rgba(0,0,0,0.1); /* 内阴影增加质感 */
}
.slider-progress {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background: linear-gradient(90deg, #22c55e, #16a34a); /* 渐变进度条 */
  border-radius: 22px; /* 进度条圆角与轨道一致 */
  transition: width 0.1s ease; /* 进度条跟随动画 */
}
.slider-btn {
  position: absolute;
  top: 0;
  left: 0;
  width: 60px; /* 加宽按钮，更易点击 */
  height: 100%; /* 按钮高度与轨道一致，一体化效果 */
  background: linear-gradient(90deg, #22c55e, #16a34a); /* 按钮渐变背景 */
  border-radius: 22px; /* 按钮圆角与轨道一致 */
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: #fff;
  box-shadow: 0 2px 8px rgba(34, 197, 94, 0.4); /* 外阴影增加立体感 */
  cursor: pointer;
  z-index: 10; /* 确保按钮在进度条上层 */
  transition: left 0.08s ease; /* 更丝滑的滑动跟随 */
}
/* 按钮按下/滑动时的动效 */
.slider-btn:active {
  box-shadow: 0 1px 4px rgba(34, 197, 94, 0.6);
  transform: scale(0.98); /* 轻微缩小，模拟按压感 */
}

/* 刷新按钮 */
.slider-refresh {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 15px;
  font-size: 14px;
  color: #666;
  padding: 8px 0;
}
.refresh-text {
  margin-left: 5px;
}

/* 过渡动画统一 */
.slider-btn, .slider-progress, .puzzle-block {
  transition: all 0.3s ease;
}
</style>