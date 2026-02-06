<template>
  <view class="page">
    <!-- 头部背景图（作为页面背景） -->
    <view class="header-bg">
      <image src="@/static/images/lottery/record_header.png" mode="widthFix" class="bg-img"></image>
    </view>

    <!-- 导航栏（悬浮在背景图上方） -->
    <view class="nav-bar">
      <view class="back-btn" @click="navBack">
        <uni-icons type="left" size="20" color="#fff"></uni-icons>
      </view>
      <view class="nav-title">开奖记录</view>
    </view>

    <!-- 加载中状态 -->
    <view v-if="loading" class="loading-container">
      <uni-load-more type="loading" color="#62269C"></uni-load-more>
    </view>

    <!-- 空数据状态 -->
    <view v-else-if="!loading && recordList.length === 0" class="empty-container">
     <!-- <image src="@/static/images/empty_record.png" mode="widthFix" class="empty-img"></image> -->
      <text class="empty-text">暂无开奖记录</text>
    </view>

    <!-- 开奖记录列表（悬浮在背景图下方） -->
    <scroll-view v-else class="record-list" scroll-y>
      <!-- 单条开奖记录 -->
      <view class="record-item" v-for="(item, idx) in recordList" :key="idx">
        <!-- 期数 + 状态标签 -->
        <view class="record-header">
          <text class="period-text">{{ item.period }}期中奖名单</text>
          <text class="status-tag" :class="item.statusClass">{{ item.statusText }}</text>
        </view>

        <!-- 用户信息 + 中奖号码 -->
        <view class="record-body">
          <view class="user-info">
            <image :src="item.avatar || '@/static/images/default_avatar.png'" mode="widthFix" class="avatar"></image>
            <text class="nickname">{{ item.nickname || '匿名用户' }}</text>
          </view>
          <!-- 彩票样式号码 -->
          <view class="lottery-number-box">
            <view class="lottery-number-item" v-for="(num, nIdx) in formatWinningNumber(item.winningNumber)" :key="nIdx">
              <text class="number-text">{{ num }}</text>
            </view>
          </view>
        </view>
        
        <!-- 开奖时间 -->
        <view class="record-footer" v-if="item.purchaseTime">
          <text class="time-text">购买时间：{{ item.purchaseTime }}</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import uniIcons from '@dcloudio/uni-ui/lib/uni-icons/uni-icons.vue'
import uniLoadMore from '@dcloudio/uni-ui/lib/uni-load-more/uni-load-more.vue'

// 获取全局app实例（适配uniapp的全局接口调用）
const app = getApp();

export default {
  components: {
    uniIcons,
    uniLoadMore
  },
  data() {
    return {
      recordList: [], // 开奖记录列表
      loading: true, // 加载状态
      activityId: '', // 活动ID（从跳转参数获取）
      page: 1, // 分页页码
      limit: 20 // 每页条数
    };
  },
  onLoad(options) {
    // 获取从上个页面传递的活动ID
    this.activityId = options.id || '';
    // 初始化请求开奖记录
    this.getLotteryRecordList();
  },
  methods: {
    // 返回上一页
    navBack() {
     uni.navigateTo({
     	url: '/pagesExt/cj/index?id=' +  this.activityId
     });
    },

    // 格式化中奖号码（过滤非数字，确保是5位）
    formatWinningNumber(numberStr) {
      if (!numberStr || typeof numberStr !== 'string') return ['-', '-', '-', '-', '-'];
      // 过滤非数字字符，不足5位补-，超过5位取前5位
      const pureNumber = numberStr.replace(/\D/g, '').padEnd(5, '-').slice(0, 5);
      return pureNumber.split('');
    },

    // 适配接口数据为页面渲染格式
    adaptRecordData(rawList) {
      if (!Array.isArray(rawList)) return [];
      
      return rawList.map(item => {
        console.log(item)
        // 状态映射（根据接口返回的status字段 + 开奖时间判断）
        let statusText = '';
        let statusClass = '';
    
        // 优先判断开奖时间：为空则直接标记为未开奖
        if (!item.win_time || item.win_time === '' || item.win_time === 0) {
          statusText = '未开奖';
          statusClass = 'status-unopened'; // 新增未开奖样式类
        } else {
          // 开奖时间存在时，再按status判断
          switch (item.status) {
            case 0: // 未中奖
              statusText = '未中奖';
              statusClass = 'status-unwin';
              break;
            case 1: // 中奖
              statusText = '恭喜中奖';
              statusClass = 'status-win';
              break;
            case 2: // 作废
              statusText = '本期作废';
              statusClass = 'status-notjoin';
              break;
            default:
              statusText = '未知状态';
              statusClass = 'status-unwin';
          }
        }
    
        // 格式化开奖时间（时间戳转字符串）
        let winTime = '';
        if (item.win_time && item.win_time !== '' && item.win_time !== 0) {
          const date = new Date(item.win_time * 1000);
          winTime = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
        }
        let purchaseTime = '';
        if (item.purchase_time) {
          const date = new Date(item.purchase_time * 1000);
          purchaseTime = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
        }
    
        return {
          period: item.period || '未知', // 期数（如1/11）
          statusText, // 状态文本
          statusClass, // 状态样式类
          avatar: item.headimg, // 用户头像
          nickname: item.nickname, // 用户昵称（脱敏）
          winningNumber: item.winning_number || '', // 中奖号码
          winTime, // 开奖时间
          purchaseTime // 购买时间
        };
      });
    },

    // 请求开奖记录列表接口
    getLotteryRecordList() {
      const that = this;
      // 显示加载状态
      this.loading = true;

      // 调用接口（替换为实际的接口地址）
      app.get('ApiLottery/winlogList', {
        id: that.activityId, // 活动ID
        page: that.page, // 页码
        limit: that.limit // 每页条数
      }, function(res) {
        // 关闭加载状态
        that.loading = false;

        // 接口成功返回
        if (res.status === 1) {
			console.log(res)
          // 适配接口数据
          const adaptedData = that.adaptRecordData(res.data?.list || []);
          // 分页加载：第一页替换，后续页追加
          if (that.page === 1) {
            that.recordList = adaptedData;
          } else {
            that.recordList = [...that.recordList, ...adaptedData];
          }
		  console.log(that.recordList)
        } else {
          // 接口返回错误
          uni.showToast({
            icon: 'none',
            title: res.msg || '获取记录失败'
          });
        }
      }, function(err) {
        // 接口请求失败（网络错误等）
        that.loading = false;
        uni.showToast({
          icon: 'none',
          title: '网络异常，请重试'
        });
        console.error('获取开奖记录失败：', err);
      });
    },

    // 下拉加载更多（可选，scroll-view触底触发）
    loadMore() {
      if (this.loading) return; // 避免重复请求
      this.page += 1;
      this.getLotteryRecordList();
    }
  }
};
</script>

<style scoped>
/* 页面基础样式：设置背景透明，让头部图作为背景 */
.page {
  min-height: 100vh;
  position: relative;
  background-color: #F8F0FF;
}

/* 头部背景图：作为页面顶部背景 */
.header-bg {
  width: 100%;
  height: 200rpx; /* 背景图高度，可根据实际调整 */
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
}
.bg-img {
  width: 100%;
  height: 100%;
}

/* 导航栏：悬浮在背景图上方 */
.nav-bar {
  display: flex;
  align-items: center;
  padding: 20rpx 30rpx;
  position: relative;
  z-index: 2; /* 层级高于背景图 */
}
.back-btn {
  width: 40rpx;
  height: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}
.nav-title {
  flex: 1;
  text-align: center;
  font-size: 32rpx;
  font-weight: bold;
  color: #FFFFFF; /* 导航文字为白色，适配背景图 */
}

/* 加载中容器 */
.loading-container {
  padding: 50rpx 0;
  text-align: center;
  position: relative;
  z-index: 2;
  margin-top: 80rpx;
}

/* 空数据容器 */
.empty-container {
  padding: 100rpx 0;
  text-align: center;
  position: relative;
  z-index: 2;
  margin-top: 80rpx;
}
.empty-img {
  width: 200rpx;
  height: 200rpx;
  margin-bottom: 20rpx;
}
.empty-text {
  font-size: 28rpx;
  color: #999999;
}

/* 开奖记录列表：悬浮在背景图下方，与背景图有间距 */
.record-list {
  padding: 20rpx 30rpx;
  position: relative;
  z-index: 2; /* 层级高于背景图 */
  margin-top: 80rpx; /* 与背景图拉开距离，实现“悬浮”效果 */
  min-height: calc(100vh - 200rpx);
}

/* 单条记录卡片（样式不变） */
.record-item {
  background: #FFFFFF;
  border-radius: 16rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 10rpx rgba(98, 38, 156, 0.1);
}

/* 记录头部（期数+状态） */
.record-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}
.period-text {
  font-size: 28rpx;
  font-weight: 500;
  color: #333333;
}
.status-tag {
  font-size: 24rpx;
  padding: 4rpx 12rpx;
  border-radius: 12rpx;
}
.status-unwin {
  color: #999999;
  background: #F5F5F5;
}
.status-win {
  color: #F9254C;
  background: #FFF2F4;
}
.status-notjoin {
  color: #62269C;
  background: #F8F0FF;
}

/* 记录主体（用户+号码） */
.record-body {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.user-info {
  display: flex;
  align-items: center;
}
.avatar {
  width: 60rpx;
  height: 60rpx;
  border-radius: 50%;
  margin-right: 15rpx;
}
.nickname {
  font-size: 26rpx;
  color: #333333;
}

/* 彩票号码样式 */
.lottery-number-box {
  display: flex;
  gap: 10rpx;
}
.lottery-number-item {
  width: 48rpx;
  height: 48rpx;
  background-color: #F9254C;
  border-radius: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
.number-text {
  font-size: 24rpx;
  font-weight: bold;
  color: #FFFFFF;
}

/* 记录底部（开奖时间） */
.record-footer {
  margin-top: 15rpx;
  padding-top: 15rpx;
  border-top: 1px solid #F5F5F5;
}
.time-text {
  font-size: 22rpx;
  color: #999999;
}
</style>