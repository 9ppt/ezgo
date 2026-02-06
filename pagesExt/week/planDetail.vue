<template>
	<view class="page">
		<view class="module">
			<view class="module_title">
				<text>第5期 <text class="module_num">5/8</text></text>
				<text class="module_state">已配送</text>
			</view>
			<view class="module_list">
				<view class="module_lable">收货人</view>
				<view class="module_text">
					王千源
				</view>
			</view>
			<view class="module_list">
				<view class="module_lable">收货日期</view>
				<view class="module_text">
					2021.09.22 / 星期五
				</view>
				<view @click="alertClick" class="module_update">
					<img  :src="pre_url+'/static/img/week/week_write.png'" alt=""/>修改
				</view>
			</view>
			<view class="module_list">
				<view class="module_lable">收货地址</view>
				<view class="module_text">
					蒙山路与颐和路交汇苏格兰小区1801
				</view>
			</view>
			<view class="module_list">
				<view class="module_lable">物流信息</view>
				<view class="module_text">
					买家已签收 便利店代签
				</view>
			</view>
		</view>
		<view class="opt">
			<view class="opt_btn">
				顺延发货
			</view>
			<view class="opt_btn">
				修改日期
			</view>
		</view>
		
		<view class="alert" v-if="alertStatus">
			<view @click="alertClick()" class="alert_none"></view>
			<view class="alert_module">
				<view class="alert_title">
					修改顺延日期
				</view>
				<view class="alert_item" v-for="(item,index) in optionList" :key="index" :class="listIndex==index?'alert_active':''" @click="itemClick(index)">
					<view class="alert_tag"></view>
					<view class="alert_data">
						<view class="alert_name">
							{{item.title}}
						</view>
						<view class="alert_text">
							{{item.text}}
						</view>
					</view>
					<img v-if="listIndex==index"  :src="pre_url+'/static/img/week/week_true.png'" class="alert_icon" alt=""/>
				</view>
				<view class="alert_opt">
					<view @click="alertClick()" class="alert_btn">
						取消
					</view>
					<view class="alert_btn">
						确定
					</view>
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
				pre_url: app.globalData.pre_url,
				optionList:[
					{
						title:"顺延一日",
						text:"默认收获日顺延一日"
					},
					{
						title:"顺延一日",
						text:"默认收获日顺延一日"
					},
					{
						title:"顺延一日",
						text:"默认收获日顺延一日"
					}
				],
				listIndex:null,
				alertStatus:false
			}
		},
		onLoad() {

		},
		methods: {
			alertClick(){
				if(this.alertStatus){
					this.alertStatus = false
				}else{
					this.alertStatus = true
				}
			},
			itemClick(e){
				console.log(e);
				this.listIndex=e;
			}
		}
	}
</script>
<style>
	page {
		background: #F6F6F6;
	}
</style>
<style scoped>
	.page {
		padding: 30rpx;
	}

	.module {
		background: #FFFFFF;
		padding: 0 30rpx 50rpx 30rpx;
		border-radius: 10rpx;
		margin: 0 auto;
		width: 690rpx;
		box-sizing: border-box;
	}

	.module_title {
		padding: 30rpx;
		border-bottom: 1px solid #f6f6f6;
		font-size: 30rpx;
		color: #333;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.module_num {
		font-size: 28rpx;
		margin-left: 30rpx;
	}

	.module_state {
		font-size: 24rpx;
		font-family: PingFang SC;
		font-weight: bold;
		color: #6FD16B;
	}

	.module_list {
		margin-top: 30rpx;
		font-size: 26rpx;
		display: flex;
		align-items: center;
	}

	.module_lable {
		width: 120rpx;
		text-align: right;
		color: #999;
	}

	.module_text {
		margin-left: 30rpx;
		color: #333;
		flex: 1;
	}
	
	.module_update{
		color: #FC4343;
	}
	.module_update img{
		height: 24rpx;
		width: 24rpx;
		margin-right: 10rpx;
	}

	.opt {
		padding: 20rpx 30rpx;
	}

	.opt_btn {
		height: 88rpx;
		background: #FD4A46;
		border-radius: 10rpx;
		font-size: 28rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		font-family: PingFang SC;
		font-weight: bold;
		color: #FFFFFF;
		box-sizing: border-box;
		margin-top: 30rpx;
	}

	.opt_btn:last-child {
		border: 1px solid #FC4343;
		background: #fff;
		color: #FC4343;
	}
	
	
	.alert{
		position: fixed;
		height: 100%;
		width: 100%;
		top: 0;
		left: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		background: rgba(0, 0, 0, 0.6);
	}
	.alert_none{
		position: absolute;
		height: 100%;
		width: 100%;
	}
	.alert_module{
		position: relative;
		width: 560rpx;
		padding: 30rpx;
		box-sizing: border-box;
		background: #FFFFFF;
		border-radius: 24rpx;
	}
	.alert_title{
		font-size: 32rpx;
		font-family: PingFang SC;
		font-weight: bold;
		color: #323232;
		text-align: center;
		padding: 0 0 20rpx 0;
	}
	.alert_close{
		position: absolute;
		right: 35rpx;
		top: 35rpx;
		height: 28rpx;
		width: 28rpx;
	}
	.alert_item{
		height: 120rpx;
		background: #F9F6F6;
		border-radius: 8rpx;
		margin-top: 20rpx;
		padding: 0 30rpx;
		display: flex;
		align-items: center;
	}
	.alert_tag{
		width: 8rpx;
		height: 8rpx;
		background: #323232;
		border-radius: 50%;
	}
	.alert_data{
		flex: 1;
		margin-left: 25rpx;
	}
	.alert_name{
		font-size: 26rpx;
		font-family: PingFang SC;
		font-weight: bold;
		color: #323232;
	}
	.alert_text{
		font-size: 22rpx;
		font-family: PingFang SC;
		font-weight: 500;
		color: #999999;
		margin-top: 15rpx;
	}
	.alert_icon{
		height: 36rpx;
		width: 36rpx;
	}
	.alert_active{
		background: #ffe8e8;
	}
	.alert_active .alert_tag{
		background: #FC4343;
	}
	.alert_active .alert_name{
		color: #FC4343;
	}
	.alert_active .alert_text{
		color: #FC4343;
		opacity: 0.7;
	}
	.alert_opt{
		margin-top: 60rpx;
		display: flex;
	}
	.alert_btn{
		flex: 1;
		height: 88rpx;
		background: #ffe8e8;
		font-weight: bold;
		color: #FC4343;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 26rpx;
		border-radius: 8rpx;
	}
	.alert_btn:last-child{
		flex: 2;
		margin-left: 20rpx;
		height: 88rpx;
		background: #FC4343;
		font-weight: bold;
		color: #fff;
		font-size: 26rpx;
		border-radius: 8rpx;
	}
</style>
