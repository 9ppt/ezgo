<template>
	<view class="container">
		<block v-if="isload">
			<view class="myscore" :style="{background:t('color1')}">
				<view class="f1">
					我的{{t('红积分')}}
					<view class="btn" @tap="goto" data-url="/pagesB/my/memberscorewithdraw"
						v-if="set.member_score_withdraw">提现</view>
				</view>
				<view class="f2">
					{{myscore}}
					<view class="pending-score" v-if="pendingRedScore > 0">
						<text class="pending-label">待领取：{{pendingRedScore}}</text>
						<button 
							class="btn-mini receive-btn" 
							:style="{background: canReceive ? '#03bc01' : '#ccc'}"
							:disabled="!canReceive || loading"
							@tap="receiveRedScore"
						>
							{{ btnText }}
						</button>
					</view>
					<view class="btn-mini" v-if="scoreTransfer" @tap="goto" data-url="/pagesExt/my/scoreTransfer">转赠
					</view>
				</view>
				<view class="item flex-bt flex-y-center">
					<view v-if="scoreWithdraw">
						<view class="label">允提{{t('积分')}}
							<view class="btn" @tap="goto" data-url="/pagesExt/my/scoreWithdraw">提现</view>
						</view>
						<view class="value">{{myscore2}}</view>
					</view>
					<view v-if="score_freeze > 0">
						<view class="label flex-y-center" @tap="goto" data-url="/pagesB/my/scorefreezelog">冻结{{t('积分')}}
							<image class="right-image" :src="pre_url+'/static/imgsrc/commission_dw.png'" />
						</view>
						<view class="value" style="margin-top: 20rpx;">{{score_freeze}}</view>
					</view>
				</view>
			</view>

			<view class="content" id="datalist">
				<block v-for="(item, index) in datalist" :key="index">
					<view class="item">
						<view class="f1">
							<text class="t1">{{item.remark}}</text>
							<text class="t2">{{item.createtime}}</text>
							<text class="t3" v-if="item.remark.indexOf('已过期失效') > -1">已过期</text>
							<text class="t3" v-if="item.remark.indexOf('已确认收取') > -1">已领取</text>
						</view>
						<view class="f2">
							<block v-if="item.score>0">
								<text class="t1">+{{item.score}}</text>
							</block>
							<block v-else>
								<text class="t2">{{item.score}}</text>
							</block>
						</view>
					</view>
				</block>
				<nodata v-if="nodata"></nodata>
			</view>
			<nomore v-if="nomore"></nomore>
		</block>
		<loading v-if="loading"></loading>
		<dp-tabbar :opt="opt"></dp-tabbar>
		<popmsg ref="popmsg"></popmsg>
	</view>
</template>

<script>
	var app = getApp();

	export default {
		data() {
			return {
				opt: {},
				loading: false,
				isload: false,
				menuindex: -1,
				pre_url: app.globalData.pre_url,
				st: 0,
				datalist: [],
				pagenum: 1,
				myscore: 0,
				myscore2: 0,
				nodata: false,
				nomore: false,
				scoreTransfer: false,
				scoreWithdraw: false,
				businessTransfer: false,
				score_freeze: 0,
				set: {},
				pendingRedScore: 0,
				canReceive: false,
				btnText: '立即领取',
				hasExpired: false,
				// ========== 核心修复：拆分请求状态标记 ==========
				isRequestingData: false,     // getdata 请求状态
				isRequestingPending: false,  // getPendingRedScore 请求状态
				isRequestingReceive: false,  // receiveRedScore 请求状态
				lastRefreshTime: 0
			};
		},

		onLoad: function(opt) {
			this.opt = app.getopts(opt);
			// 初始化时重置所有请求状态
			this.isRequestingData = false;
			this.isRequestingPending = false;
			this.isRequestingReceive = false;
			// 并发执行两个请求（现在用独立状态，不会阻塞）
			this.getdata();
			this.getPendingRedScore();
		},
		onPullDownRefresh: function() {
			const now = Date.now();
			if (now - this.lastRefreshTime < 10000) {
				uni.stopPullDownRefresh();
				this.$refs.popmsg.show({msg: '刷新太频繁，请稍后再试', type: 'warning'});
				return;
			}
			this.lastRefreshTime = now;

			// 刷新前重置所有状态
			this.isRequestingData = false;
			this.isRequestingPending = false;
			this.pagenum = 1;
			this.datalist = [];
			this.nodata = false;
			this.nomore = false;
			
			this.getdata();
			this.getPendingRedScore();
			
			setTimeout(() => {
				uni.stopPullDownRefresh();
			}, 500);
		},
		onReachBottom: function() {
			console.log('上拉加载：isRequestingData=', this.isRequestingData, 'nodata=', this.nodata, 'nomore=', this.nomore);
			if (!this.nodata && !this.nomore && !this.isRequestingData) {
				this.pagenum = this.pagenum + 1;
				this.getdata(true);
			}
		},
		methods: {
			// ========== 修复 getdata：使用独立状态标记 ==========
			getdata: function(loadmore) {
				console.log('getdata：isRequestingData=', this.isRequestingData, 'loadmore=', loadmore);
				if (this.isRequestingData) {
					console.warn('getdata请求中，拦截重复调用');
					return;
				}
				
				if (!loadmore) {
					this.pagenum = 1;
					this.datalist = [];
				}
				var that = this;
				var pagenum = that.pagenum;
				var st = that.st;
				that.nodata = false;
				that.nomore = false;
				that.loading = true;
				that.isRequestingData = true; // 标记getdata请求中
				
				app.post('ApiMy/redscorelog', {
					st: st,
					pagenum: pagenum
				}, function(res) {
					// 成功回调：重置getdata状态
					that.loading = false;
					that.isRequestingData = false;
					console.log('getdata成功：', res);
					
					var data = res.data || [];
					if (pagenum == 1) {
						uni.setNavigationBarTitle({
							title: that.t('积分') + '明细'
						});
						that.myscore = res.myscore || 0;
						that.myscore2 = res.score_withdraw || 0;
						that.scoreTransfer = res.scoreTransfer || false;
						that.scoreWithdraw = res.scoreWithdraw || false;
						that.businessTransfer = res.businessTransfer || false;
						that.score_freeze = res.scoreFreeze || 0;
						that.datalist = data;
						that.set = res.set || {};
						if (data.length == 0) {
							that.nodata = true;
						}
						that.isload = true;
					} else {
						if (data.length == 0) {
							that.nomore = true;
						} else {
							that.datalist = that.datalist.concat(data);
						}
					}
				}, function(err) {
					// 错误回调：重置getdata状态
					console.error('getdata失败：', err);
					that.loading = false;
					that.isRequestingData = false;
					that.$refs.popmsg.show({msg: '数据加载失败，请重试', type: 'error'});
				});
				
				// 兜底：超时重置getdata状态
				setTimeout(() => {
					if (that.isRequestingData) {
						console.warn('getdata超时，强制重置isRequestingData');
						that.isRequestingData = false;
						that.loading = false;
					}
				}, 10000);
			},
			// ========== 修复 getPendingRedScore：使用独立状态标记 ==========
			getPendingRedScore() {
				console.log('getPendingRedScore：isRequestingPending=', this.isRequestingPending);
				if (this.isRequestingPending) {
					console.warn('getPendingRedScore请求中，拦截重复调用');
					return;
				}
				
				var that = this;
				that.isRequestingPending = true; // 标记getPendingRedScore请求中
				
				app.get('ApiMy/getPendingRedScore', {
					uid: app.globalData.uid
				}, function(res) {
					// 成功回调：重置getPendingRedScore状态
					that.isRequestingPending = false;
					console.log('getPendingRedScore成功：', res);
					
					if (res.code === 1) {
						
						that.pendingRedScore = res.data.pending_red_score || 0;
						that.hasExpired = res.data.has_expired || false;
						
						if (that.pendingRedScore > 0 && !that.hasExpired) {
							that.canReceive = true;
							that.btnText = '立即领取';
						} else if (that.pendingRedScore > 0 && that.hasExpired) {
							that.canReceive = false;
							that.btnText = '积分已过期';
						} else {
							that.canReceive = false;
							that.btnText = '暂无待领取';
						}
					} else {
						that.$refs.popmsg.show({msg: res.msg || '获取待领取积分失败', type: 'error'});
					}
				}, function(err) {
					// 错误回调：重置getPendingRedScore状态
					console.error('getPendingRedScore失败：', err);
					that.isRequestingPending = false;
					that.$refs.popmsg.show({msg: '网络异常，请重试', type: 'error'});
				});
				
				// 兜底：超时重置getPendingRedScore状态
				setTimeout(() => {
					if (that.isRequestingPending) {
						console.warn('getPendingRedScore超时，强制重置isRequestingPending');
						that.isRequestingPending = false;
					}
				}, 10000);
			},
			// ========== 修复 receiveRedScore：使用独立状态标记 ==========
			receiveRedScore() {
			
				console.log('receiveRedScore：isRequestingReceive=', this.isRequestingReceive, 'canReceive=', this.canReceive);
				var that = this;
				if (!that.canReceive || that.isRequestingReceive || that.loading) {
					console.warn('领取条件不满足，拦截');
					return;
				}
				
				that.isRequestingReceive = true; // 标记receiveRedScore请求中
				that.loading = true;
				
				app.post('ApiMy/confirmRedScore', {
					uid: app.globalData.mid
				}, function(res) {
					// 成功回调：重置receiveRedScore状态
					that.loading = false;
					that.isRequestingReceive = false;
					console.log('receiveRedScore成功：', res);
					
					if (res.code === 1) {
						 uni.showToast({
						        title: '领取成功！',
						        icon: 'success',
						        duration: 2000
						    });
						 that.getPendingRedScore(); // 刷新待领取积分
						            that.getdata(); // 刷新积分明细列表
					} else {
						 uni.showToast({
						        title: '领取失败！',
						        icon: 'error',
						        duration: 2000
						    });
						
					}
				}, function(err) {
					// 错误回调：重置receiveRedScore状态
					console.error('receiveRedScore失败：', err);
					that.loading = false;
					that.isRequestingReceive = false;
					uni.showToast({
					       title: '网络异常，领取失败',
					       icon: 'error',
					       duration: 2000
					   });
				
				});
				
				// 兜底：超时重置receiveRedScore状态
				setTimeout(() => {
					if (that.isRequestingReceive) {
						console.warn('receiveRedScore超时，强制重置isRequestingReceive');
						that.isRequestingReceive = false;
						that.loading = false;
					}
				}, 10000);
			},
			changetab: function(e) {
				var st = e.currentTarget.dataset.st;
				this.st = st;
				uni.pageScrollTo({
					scrollTop: 0,
					duration: 0
				});
				// 切换标签前重置getdata状态
				this.isRequestingData = false;
				this.getdata();
			},
		}
	};
</script>
<style>
	.myscore {
		width: 94%;
		margin: 20rpx 3%;
		border-radius: 10rpx 56rpx 10rpx 10rpx;
		position: relative;
		display: flex;
		flex-direction: column;
		padding: 70rpx 30rpx;
		box-sizing: border-box;
	}

	.myscore .f1 {
		color: rgba(255, 255, 255, 0.8);
		font-size: 24rpx;
		margin-bottom: 20rpx;
		display: flex;
		align-items: center;
	}

	.myscore .f2 {
		color: #fff;
		font-size: 64rpx;
		font-weight: bold;
		position: relative;
		margin-bottom: 30rpx;
		display: flex;
		align-items: center;
	}

	/* 🔥 核心优化：左右对齐的待领取容器 */
	.pending-score {
		position: absolute;
		left: 0;
		right: 0;
		top: 140rpx;
		font-size: 24rpx;
		color: #fff;
		/* 关键：使用flex实现左右对齐 */
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 0 0rpx;
	}
	.pending-label {
		background: rgba(0,0,0,0.2);
		padding: 10rpx 20rpx;
		border-radius: 25rpx;
		color: #fff;
		font-size: 26rpx;
	}

	/* 🔥 立即领取按钮：醒目设计+固定右侧 */
	.receive-btn {
		width: 140rpx;
		height: 55rpx;
		text-align: center;
		border: none;
		border-radius: 28rpx;
		color: #fff;
		font-size: 26rpx;
		font-weight: bold;
		background: #03bc01 !important;
		box-shadow: 0 4rpx 15rpx rgba(3, 188, 1, 0.5);
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all 0.2s ease;
	}
	.receive-btn:active {
		transform: scale(0.95);
		box-shadow: 0 2rpx 10rpx rgba(3, 188, 1, 0.3);
	}
	.receive-btn:disabled {
		background: #ccc !important;
		color: #999;
		box-shadow: none;
		transform: scale(1);
	}

	/* 转赠按钮 */
	.btn-mini {
		position: absolute;
		right: 30rpx;
		top: 10rpx;
		width: 100rpx;
		height: 40rpx;
		text-align: center;
		border: 1px solid #e6e6e6;
		border-radius: 20rpx;
		color: #fff;
		font-size: 22rpx;
		font-weight: bold;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	/* 其他原有样式保留 */
	.myscore .item {
		min-width: 50%;
		color: #FFFFFF;
		padding: 0 10%;
		margin-top: 30rpx;
	}
	.myscore .item .label {
		font-size: 26rpx
	}
	.myscore .item .value {
		font-size: 44rpx;
		margin-top: 10rpx;
		font-weight: bold;
	}
	.myscore .btn {
		height: 50rpx;
		text-align: center;
		border: 1px solid #e6e6e6;
		border-radius: 10rpx;
		color: #fff;
		font-size: 24rpx;
		font-weight: bold;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		margin-left: 10rpx;
		padding: 0 10rpx;
	}
	.content {
		width: 94%;
		margin: 0 3%;
	}
	.content .item {
		width: 100%;
		margin: 20rpx 0;
		background: #fff;
		border-radius: 5px;
		padding: 20rpx 20rpx;
		display: flex;
		align-items: center
	}
	.content .item .f1 {
		flex: 1;
		display: flex;
		flex-direction: column
	}
	.content .item .f1 .t1 {
		color: #000000;
		font-size: 30rpx;
		word-break: break-all;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.content .item .f1 .t2 {
		color: #666666
	}
	.content .item .f1 .t3 {
		color: #ff6600;
		font-size: 24rpx;
		margin-top: 5rpx;
	}
	.content .item .f2 {
		flex: 1;
		font-size: 36rpx;
		text-align: right
	}
	.content .item .f2 .t1 {
		color: #03bc01
	}
	.content .item .f2 .t2 {
		color: #000000
	}
	.data-empty {
		background: #fff
	}
	.btn-xs {
		min-width: 100rpx;
		height: 50rpx;
		line-height: 50rpx;
		text-align: center;
		border: 1px solid #e6e6e6;
		border-radius: 10rpx;
		color: #fff;
		font-size: 24rpx;
		font-weight: bold;
		margin-bottom: 10rpx;
		padding: 0 20rpx;
	}
	.right-image {
		height: 32rpx;
		width: 32rpx;
		margin-left: 5rpx;
	}
</style>