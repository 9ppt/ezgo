<template>
	<view>
		<view class="page">
			<view class="head">
				<img class="head_img"
					src="https://gw.alicdn.com/bao/uploaded/i3/42321555/O1CN011NMEKXl6ed3PqU3_!!42321555.jpg_300x300q90.jpg"
					alt="" />
				<view>
					<view class="head_title">伊利原生高钙高品质鲜牛奶</view>
					<view class="head_text">家庭装 | 每周送一次</view>
					<view class="head_price"><text class="head_icon">￥</text>27.90</view>
				</view>
			</view>
			<view class="body">
				<view class="body_item">
					<view class="body_title">订购规格<text class="body_text">根据选择推荐计划</text></view>
					<view class="body_content">
						<view v-for="(item,index) in specsList" :key="index" @click="specsClick(index)" class="body_tag" :class="specsIndex===index?'body_active':''">{{item.lable}}</view>
					</view>
				</view>
				<view class="body_item">
					<view class="body_title">配送频率</view>
					<view class="body_content">
						<view v-for="(item,index) in rateList" :key="index" @click="rateClick(index)" class="body_tag" :class="rateIndex===index?'body_active':''">{{item.lable}}</view>
					</view>
				</view>
				<view class="body_item">
					<view class="body_title body_bt">
						<span>开始时间</span>
						<view class="body_data">每周日 10月01日 <img class="body_detail" :src="pre_url+'/static/img/week/week_detail.png'" /> </view>
					</view>
				</view>
				<view class="body_item">
					<view class="body_title body_bt">
						<span>配送期数</span>
						<view class="body_data">
							<img @click="num==1?null:--num" class="body_opt" :class="num==1?'body_disabled':''" :src="pre_url+'/static/img/week/week_cut.png'" />
							<view class="body_num">
								{{num}}
							</view>
							<img @click="++num" class="body_opt"  :src="pre_url+'/static/img/week/week_add.png'" />
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="operate">
			<view class="operate_data">
				<view class="operate_text">
					配送<text class="operate_color">12</text>期，共<text class="operate_color">24</text>件商品
				</view>
				<view class="operate_price">
					<text class="operate_lable">总价：</text><text class="operate_tag">￥</text><text class="operate_num">669.05</text>
				</view>
			</view>
			<view class="operate_btn">
				去结算
			</view>
		</view>
	</view>
</template>

<script>
	var app = getApp();
	export default {
		data() {
			return {
				pre_url: app.globalData.pre_url,
				num: 1,
				specsList:[
					{
						lable:"家庭装",
						value:"1"
					},
					{
						lable:"体验装",
						value:"2"
					},
					{
						lable:"780ml超大杯",
						value:"3"
					}
				],
				specsIndex: '',
				rateList:[
					{
						lable:"每周一次",
						value:"1"
					},
					{
						lable:"每月一次",
						value:"2"
					}
				],
				rateIndex: ''
			}
		},
		onLoad() {

		},
		methods: {
			specsClick(e){
				this.specsIndex = e;
			},
			rateClick(e){
				this.rateIndex = e;
			}
		}
	}
</script>
<style>
	page {
		background: #f6f6f6;
	}
</style>
<style scoped>
	.page {
		padding: 30rpx 30rpx 130rpx 30rpx;
	}

	.head {
		position: relative;
		width: 690rpx;
		padding: 30rpx;
		background: #FFFFFF;
		border-radius: 10rpx;
		box-sizing: border-box;
		margin: 0 auto;
		display: flex;
	}

	.head_img {
		width: 172rpx;
		height: 172rpx;
		border-radius: 10rpx;
		margin-right: 30rpx;
	}

	.head_title {
		font-size: 28rpx;
		font-family: PingFang SC;
		font-weight: bold;
		color: #323232;
	}

	.head_text {
		font-size: 24rpx;
		font-family: PingFang SC;
		font-weight: 500;
		color: #999999;
		margin-top: 15rpx;
	}

	.head_price {
		font-size: 32rpx;
		font-weight: bold;
		color: #FD4A46;
		margin-top: 30rpx;
	}

	.head_icon {
		font-size: 24rpx;
		font-family: PingFang SC;
		font-weight: 500;
		font-weight: normal;
		color: #FD4A46;
	}

	.body {
		position: relative;
		width: 690rpx;
		padding: 0 30rpx;
		background: #FFFFFF;
		border-radius: 10rpx;
		box-sizing: border-box;
		margin: 20rpx auto 0 auto;
	}

	.body_item {
		padding: 30px 0;
		border-bottom: 1px solid #f6f6f6;
	}

	.body_item:last-child {
		border-bottom: none;
	}

	.body_title {
		font-size: 28rpx;
		font-family: PingFang SC;
		font-weight: bold;
		color: #323232;
		padding-bottom: 20rpx;
	}

	.body_text {
		font-size: 24rpx;
		font-family: PingFang SC;
		font-weight: 500;
		color: #999999;
		margin-left: 20rpx;
	}

	.body_content {
		position: relative;
		display: flex;
	}

	.body_tag {
		padding: 0 25rpx;
		height: 54rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		background: #F4F4F4;
		border-radius: 27rpx;
		margin: 20rpx 20rpx 0 0;
		font-size: 22rpx;
		font-family: PingFang SC;
	}

	.body_active {
		background: rgba(252, 67, 67, 0.1200);
		border: 1px solid #FC4343;
		color: #FC4343;
		box-sizing: border-box;
	}

	.body_bt {
		display: flex;
		padding: 0;
		justify-content: space-between;
	}

	.body_data {
		font-size: 28rpx;
		font-weight: normal;
		font-family: PingFang SC;
		font-weight: 500;
		color: #686868;
		display: flex;
		align-items: center;
	}

	.body_detail {
		height: 35rpx;
		width: 35rpx;
		margin-left: 10rpx;
	}

	.body_opt {
		height: 40rpx;
		width: 40rpx;
	}

	.body_num {
		font-size: 28rpx;
		font-weight: bold;
		color: #686868;
		padding: 0 20rpx;
	}

	.body_disabled {
		opacity: 0.5;
	}

	.operate {
		position: fixed;
		bottom: 0;
		width: 100%;
		height: 108rpx;
		background: #FFFFFF;
		box-sizing: border-box;
		padding: 15rpx 30rpx;
		display: flex;
		align-items: center;
		box-shadow: 0rpx 0rpx 18rpx 0rpx rgba(132, 132, 132, 0.3200);
	}

	.operate_data {
		flex: 1;
	}

	.operate_text {
		font-size: 22rpx;
		color: #999999;
	}

	.operate_color {
		color: #FC4343;
	}

	.operate_price {
		font-size: 24rpx;
		font-family: Alibaba PuHuiTi;
		color: #FC4343;
		margin-top: 5rpx;
	}

	.operate_lable {
		font-size: 22rpx;
		color: #222222;
	}

	.operate_tag {
		font-size: 24rpx;
		font-family: Alibaba PuHuiTi;
		font-weight: bold;
		color: #FC4343;
	}

	.operate_num {
		font-weight: bold;
		font-size: 30rpx;
		color: #FC4343;
	}

	.operate_btn {
		width: 320rpx;
		background: #FD4A46;
		border-radius: 8rpx;
		text-align: center;
		line-height: 80rpx;
		font-size: 28rpx;
		font-family: PingFang SC;
		font-weight: bold;
		color: #FFFFFF;
	}
</style>
