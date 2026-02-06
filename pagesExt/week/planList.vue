<template>
	<view>
		<view class="page">
			<view class="body">
				<view class="body_progress">
					<view v-for="(item,index) in dataList" :key="index">
						<view v-if="index==0" :class="item.state==2?'progress_active':''">
							<view class="progress_tag"></view>
						</view>
						<view v-if="index!=0" :class="item.state==2?'progress_active':''">
							<view class="progress_line"></view>
							<view class="progress_tag"></view>
						</view>
					</view>
				</view>
				<view class="body_module">
					<view class="body_list" v-for="(item,index) in dataList" :key="index" :class="item.state==2?'list_active':''">
						<view class="body_data">
							<view class="body_title">{{item.title}}<img :src="pre_url+'/static/img/week/week_detail.png'" class="body_icon" alt=""/></view>
							<view class="body_text">配送日: {{item.date}}</view>
						</view>
						<view class="body_state">{{item.state==1?'待配送':'已配送'}}</view>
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
				dataList:[
					{
						title:"第1期",
						date:"2021/10/15",
						state:2 //1待配送 2已配送
					},
					{
						title:"第2期",
						date:"2021/10/16",
						state:2
					},
					{
						title:"第3期",
						date:"2021/10/17",
						state:2
					},
					{
						title:"第4期",
						date:"2021/10/18",
						state:2
					},
					{
						title:"第5期",
						date:"2021/10/19",
						state:1
					},
					{
						title:"第6期",
						date:"2021/10/20",
						state:1
					},
					{
						title:"第7期",
						date:"2021/10/21",
						state:1
					},
					{
						title:"第8期",
						date:"2021/10/22",
						state:1
					}
				]
			}
		},
		onLoad() {

		},
		methods: {
			
		}
	}
</script>
<style>
	page{
		background: #F6F6F6;
	}
</style>
<style scoped>
	.page{
		position: relative;
		padding: 30rpx;
	}
	.body{
		width: 690rpx;
		padding: 20rpx 30rpx 20rpx 0;
		background: #FFFFFF;
		display: flex;
		box-sizing: border-box;
		border-radius: 10rpx;
		margin: 0 auto;
	}
	.body_progress{
		width: 120rpx;
		height: 100%;
	}
	.progress_tag{
		width: 19rpx;
		height: 19rpx;
		border: 4rpx solid #D0D0D0;
		border-radius: 50%;
		margin: 5rpx auto 0 auto;
	}
	.progress_tag:first-child{
		margin: 50rpx auto 0 auto;
	}
	.progress_line{
		width: 1px;
		height: 127rpx;
		background: #d0d0d0;
		margin: 5rpx auto 0 auto;
	}
	.progress_active .progress_tag{
		border: 4rpx solid #6FD16B;
	}
	.progress_active .progress_line{
		background: #6FD16B;
	}
	
	
	
	.body_module{
		flex: 1;
	}
	.body_list{
		position: relative;
		margin-top: 20rpx;
		padding: 25rpx 0;
		display: flex;
		align-items: center;
		border-bottom: 1px solid #F6F6F6;
	}
	.body_list:first-child{
		margin-top: 0;
	}
	.body_list:last-child{
		border-bottom: 0;
	}
	.body_data{
		flex: 1;
	}
	.body_title{
		font-size: 28rpx;
		font-family: PingFang SC;
		color: #999999;
		display: flex;
		align-items: center;
	}
	.body_icon{
		height: 30rpx;
		width: 30rpx;
		margin-left: 10rpx;
	}
	.body_text{
		font-size: 24rpx;
		font-family: PingFang SC;
		font-weight: 500;
		color: #999999;
		margin-top: 18rpx;
	}
	.body_state{
		font-size: 24rpx;
		font-family: PingFang SC;
		color: #BBBBBB;
	}
	
	.list_active .body_title{
		color: #323232;
	}
	.list_active .body_state{
		color: #6FD16B;
	}
</style>
