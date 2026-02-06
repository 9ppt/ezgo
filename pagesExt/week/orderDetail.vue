<template>
	<view>
		<view class="banner">
			<img :src="pre_url+'/static/img/week/week_banner.png'" class="banner_img" alt="" />
			<img :src="pre_url+'/static/img/week/week_icon.png'" class="banner_icon" alt="" />
			<view class="banner_data">
				<view class="banner_title">
					待支付
				</view>
				<view class="banner_text">
					请在30分钟内完成支付，超时将自动取消
				</view>
			</view>
		</view>

		<view class="body">
			<view class="body_title">
				服务信息
			</view>
			<view class="body_module">
				<img src="https://gw.alicdn.com/bao/uploaded/i3/42321555/O1CN011NMEKXl6ed3PqU3_!!42321555.jpg_300x300q90.jpg"
					class="body_img" alt="" />
				<view class="body_data">
					<view class="body_name">
						伊利原生高钙高品质鲜牛奶
					</view>
					<view class="body_text">
						家庭装 | 每周送一次
					</view>
					<view class="body_price">
						<text>398<text class="body_tag">元</text></text>
						<text class="body_num">x1</text>
					</view>
				</view>
			</view>

			<view class="body_list">
				<text>需付定金</text>
				<text>￥0.00</text>
			</view>
			<view class="body_list">
				<text>上门费</text>
				<text>￥0.00</text>
			</view>
			<view class="body_list">
				<text>合计金额</text>
				<text class="body_color">￥498.50</text>
			</view>
			<view class="body_list">
				<text>备注信息</text>
				<text>无</text>
			</view>
			<view class="body_list">
				<text>配送计划</text>



				<view class="body_time">
					<text>9月28日起 每周一</text>
					<img :src="pre_url+'/static/img/week/week_detail.png'" alt="" />
				</view>
			</view>
			<view class="body_list">
				<text>上门费</text>
				<text>￥0.00</text>
			</view>
			<view class="body_list">
				<text>合计金额</text>
				<text class="body_color">￥498.50</text>
			</view>

		</view>

		<view class="opt">
			<view class="opt_module">
				<view class="opt_btn">
					取消订单
				</view>
				<view class="opt_btn">
					去支付
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	var app = getApp();
	export default {
		data() {
			return {
				pre_url: app.globalData.pre_url
			}
		},
		onLoad() {

		},
		methods: {

		}
	}
</script>
<style>
	page {
		background: #F6F6F6;
	}
</style>
<style scoped>
	.banner {
		position: relative;
		width: 100%;
	}

	.banner_img {
		width: 100%;
		display: block;
	}

	.banner_icon {
		position: absolute;
		right: 70rpx;
		top: 30rpx;
		height: 124rpx;
		width: 124rpx;
	}

	.banner_data {
		position: absolute;
		top: 0;
		width: 100%;
		box-sizing: border-box;
		padding: 60rpx 60rpx 0 60rpx;
	}

	.banner_title {
		font-size: 40rpx;
		font-family: PingFang SC;
		font-weight: bold;
		color: #FFFFFF;
	}

	.banner_text {
		font-size: 26rpx;
		font-family: PingFang SC;
		font-weight: 500;
		color: rgba(255, 255, 255, 0.6);
		margin-top: 28rpx;
	}

	.body {
		position: relative;
		width: 690rpx;
		box-sizing: border-box;
		padding: 30rpx 30rpx 0 30rpx;
		margin: -200rpx auto 0 auto;
		background: #fff;
		border-radius: 10rpx;
	}

	.body_title {
		font-size: 30rpx;
		font-family: PingFang SC;
		font-weight: bold;
		color: #111111;
	}

	.body_module {
		padding: 45rpx 0 20rpx 0;
		display: flex;
	}

	.body_data {
		flex: 1;
	}

	.body_img {
		width: 172rpx;
		height: 172rpx;
		border-radius: 10rpx;
		margin-right: 30rpx;
		flex-shrink: 0;
	}

	.body_name {
		font-size: 28rpx;
		font-family: PingFang SC;
		font-weight: bold;
		color: #323232;
	}

	.body_text {
		font-size: 24rpx;
		font-weight: 500;
		color: #999999;
		margin-top: 15rpx;
	}

	.body_price {
		font-size: 32rpx;
		font-family: Arial;
		font-weight: bold;
		color: #FD4A46;
		margin-top: 30rpx;
		display: flex;
		justify-content: space-between;
	}

	.body_tag {
		font-size: 20rpx;
		font-family: PingFang SC;
		font-weight: 500;
		color: #FD4A46;
	}

	.body_num {
		font-size: 28rpx;
		font-family: PingFang SC;
		font-weight: 500;
		color: #222222;
	}

	.body_list {
		position: relative;
		width: 630rpx;
		height: 88rpx;
		margin: 0 auto;
		font-size: 26rpx;
		font-family: PingFang SC;
		font-weight: 500;
		color: #222222;
		display: flex;
		align-items: center;
		justify-content: space-between;
		border-bottom: 1px solid #f7f7f7;
	}

	.body_list:last-child {
		border-bottom: 0;
	}

	.body_time {
		display: flex;
		align-items: center;
	}

	.body_time img {
		height: 35rpx;
		width: 35rpx;
		margin-left: 15rpx;
	}

	.body_color {
		color: #FF5347;
	}

	.opt {
		position: relative;
		width: 100%;
		height: 105rpx;
		margin-top: 30rpx;
	}

	.opt_module {
		position: fixed;
		height: 105rpx;
		width: 100%;
		background: #fff;
		bottom: 0;
		padding: 0 40rpx;
		box-sizing: border-box;
		display: flex;
		align-items: center;
		justify-content: space-between;
		box-shadow: 0px 0px 18px 0px rgba(132, 132, 132, 0.3200);
	}

	.opt_btn {
		width: 320rpx;
		height: 80rpx;
		border-radius: 8rpx;
		font-size: 28rpx;
		font-family: PingFang SC;
		font-weight: bold;
		color: #FD4A46;
		background: #FFE9E8;
		text-align: center;
		line-height: 80rpx;
	}

	.opt_btn:last-child {
		color: #fff;
		background: #FD4A46;
	}
</style>
