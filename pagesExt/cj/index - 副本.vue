<template>
	<scroll-view class="page" scroll-y="true">
		<view class="relative">
			<view class="block_1"></view>
			<view class="flex flex1 justifyContent">
				<view class="titleImage"></view>
			</view>
			<view class="flex flex1 justifyContent">
				<view class="timeImage flex justifyContent itemsCenter">
					<text class="timeText">开奖倒计时:</text>
					<uni-countdown v-if="showCount" :showDay="hours >= 24 ? true : false" class="timeText"
						backgroundColor="" color="#62269C" splitorColor="#62269C" :hour="hours" :minute="minutes"
						:second="seconds" />
				</view>
			</view>
			<view class="flex flex1 justifyContent">
				<view class="flex flex1 digitBoxAb">
					<view :class="['digitBox']" v-for="(item, index) in 5" :key="item"></view>
					<view style="position: absolute;">
						<fui-digital-roller :value="rollerValue" width="93" height="112" size="48"></fui-digital-roller>
					</view>
				</view>
			</view>
			<view class="flex flex1 justifyContent" @click="cj">
				<view class="btnImageText"></view>
			</view>
		</view>
		<view class="flex-col mt10">
			<view class="flex itemsCenter ml14 mr14">
				<view class="prizeTitle flex flex1">
					<text>奖品展示</text>
				</view>
				<view class="flex prizeSubTitle flex1 justifyEnd itemsCenter" @click="handleClickMorePrize">
					更多奖品
					<text class="back"></text>
				</view>
			</view>
			<view class="mt10 ml14">
				<fui-horizontal-scroll scrollWidth='0' scrollBarWidth="0" scrollHeight="0"
					background="rgba(255, 43, 43, .08)" scrollBarColor="#62269C">
					<view class="fui-list">
						<view class="fui-list--item" @click="handleClickDetail(item)"
							v-for="(item, index) in goodsLists" :key="index">
							<fui-lazyload radius="14" :width="200" :height="185" :src="item.pic" mode="aspectFill" />
						</view>
					</view>
				</fui-horizontal-scroll>
			</view>

			<view>
				<view class="flex mt10 flex-col justifyContent itemsCenter relative" @click="openShowBottomPop(item)">
					<view class="drawImage"></view>
					<view class="drawTitleBox flex itemsCenter">
						<view class="drawTitle text170">
							开奖进度
						</view>
						<view class="drawSubTitle text1 ml5">
							测试5
							<!-- 			<uni-countdown v-if="winshowCount" :showDay="winhours >= 24 ? true : false" class="timeText"
								backgroundColor="" :hour="winhours" :minute="winminutes" :second="winseconds" /> -->
						</view>
						<!-- 	<view style="width: 120rpx; height: 100rpx; border-radius: 24rpx;"><img src="https://backend.ssy996.com/static/img/1.png"
								style="width: 100%; height:100%; border-radius: 24rpx;" /></view> -->
					</view>
					<view class="popMsgBox mr17 ">
						<text class="text200">开奖所需人数</text>
						<text class="ml5 cf9">0</text>
					</view>
					<view class="progressBox">
						<fui-progress :height="16" :percent="2" background="rgba(249, 37, 76, 0.1)"
							activeColor="#62269C" showInfo></fui-progress>
					</view>
					<view style="position: absolute;bottom: 80rpx;width: 637rpx;">
						123
					</view>
					<view class="integralBox flex itemsCenter justifySpace">
						<view class="flex itemsCenter">
							<text class="integralText">剩余绿分</text>
							<text class="integralNumber ml14">{{userInfo.score}}</text>
						</view>
						<view class="flex itemsCenter">
							<text class="integralText">购买票数</text>
							<text class="integralNumber ml14">4</text>
						</view>
					</view>
				</view>
				<!-- 中奖号码 -->
				<view class="flex flex1 justifyContent itemsCenter mt20 relative">
					<view class="winningNumberImage"></view>
					<view class="winningBox">
						<view class="flex flex1 itemsCenter" style="width: 100%;">
							<view class="flex flex1">
								<text class="drawTitle">上期中奖号码</text>
							</view>
							<view class="flex itemsCenter" @click="handleClickLottery">
								<text class="drawSubTitle">查看历史中奖号码</text>
								<text class="back"></text>
							</view>
						</view>
						<view class="flex" style="margin-top: 20rpx;">
							<view class="flex flex1">
								<!-- <fui-lazyload radius="20" :width="40" :height="40" :src="drawList.avatar"
									mode="aspectFill" /> -->
								<text class="winningText ml14">333</text>
							</view>
							<view class="flex">
								123123
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="flex flex1 mt20">
			<view class="flex-col itemsCenter justifyContent" style="width: 20%;" @click="handleClickItem(item)"
				v-for="(item, idx) in loopData0" :key="idx">
				<view class="">
					<image class="imageBox" :src="item.lanhuimage" mode=""></image>
				</view>
				<view class="imageBoxText">
					<text>{{ item.lanhutext }}</text>
				</view>
			</view>
		</view>
		<view class="explain flex justifyContent flex1">
			<text>{{info.guize}}</text>
		</view>
		<fui-landscape :show="showLandscape" @close="showLandscape = false">
			<view class="relative paragraphBg">
				<view class="flex itemsCenter justifyContent">
					<text class="landscapeText">测试7</text>
				</view>
				<view class="flex-col paragraphBox boxScrol">
					<view class="flex-col">
						<view class="paragraphTitle">
							一、测试9
						</view>
						<view class="paragraphSubTitle">
							{{ lotteryList[this.switchIndex] ? lotteryList[this.switchIndex].starttime +
								'-' + lotteryList[this.switchIndex].endtime : '' }}
						</view>
					</view>
					<view class="flex-col mt20">
						<view class="paragraphTitle">
							二、测试10
						</view>
						<view class="paragraphSubTitle ">
							<rich-text
								:nodes="lotteryList[this.switchIndex] ? lotteryList[this.switchIndex].guize : ''"></rich-text>
						</view>
					</view>
				</view>
			</view>

		</fui-landscape>
		<fui-bottom-popup :show="showBottomPop">
			<view class="fui-custom__wrap flex-col">
				<view class="custom__wrap_header flex">
					<view class="flex flex1 lotteryText">
						购买奖券
					</view>
					<view @click="showBottomPop = false">
						<image style="width: 20rpx;height: 20rpx;" src="./static/images/Vector.png" mode=""></image>
					</view>
				</view>
				<view class="custom__wrap_contont flex-col">
					<view class="flex flex1 justifyContent custom__wrap_contont_name">
						购买奖券数
					</view>
					<view class="custom__wrap_contont_input flex itemsCenter justifyContent mt20">
						<fui-input-number v-model="inputNumberVal" height="96" width="500" :size="50"
							backgroundColor="#F6F8FC" signColor="#333" color="#333" :max="5"></fui-input-number>
					</view>
					<view class="flex justifyContent flex1 mt20">
						<view class="flex flex1 shengyu">
							剩余绿分
						</view>
						<view class="flex jifen">
							<text>剩余</text>
							<text style="padding: 0 10rpx;">{{ userInfo.score }}</text>
							<text>绿分</text>

						</view>
					</view>
				</view>
				<view class="zhanwei mt20"></view>
				<view class="flex justifyContent mt20">
					<view class="shengyujifen flex itemsCenter">
						<view class="flex flex1 pl17 pr17">
							<view class="flex-col flex1">
								<view class="jifenText">
									花费绿分
								</view>
								<view class="jifenSubText">
									1张奖券/500积分
								</view>
							</view>
							<view class="flex itemsCenter">
								<text class="jifenNumber">500</text>
								<text class="unit ml5">绿分</text>
							</view>
						</view>
					</view>
				</view>
				<view class="flex justifyContent mt20">
					<view class="sumitBox flex justifyContent itemsCenter" @click="handleSumit">
						确定
					</view>
				</view>
			</view>
		</fui-bottom-popup>
	</scroll-view>

</template>
<script>
	import fuiHorizontalScroll from "./components/fui-horizontal-scroll/fui-horizontal-scroll.vue"
	import fuiLazyload from "./components/fui-lazyload/fui-lazyload.vue"
	import fuiProgress from "./components/fui-progress/fui-progress.vue"
	import fuiDigitalRoller from "./components/fui-digital-roller/fui-digital-roller.vue"
	import fuiLandscape from './components/fui-landscape/fui-landscape.vue'
	import fuiBottomPopup from './components/fui-bottom-popup/fui-bottom-popup.vue'
	import fuiInputNumber from "./components/fui-input-number/fui-input-number.vue"
	import {
		mapActions
	} from 'vuex';
	var app = getApp();
	export default {
		data() {
			return {
				opt: {},
				loopData0: [{
						lanhuimage: require('./static/images/ic_cj_gz.png'),
						lanhutext: "抽奖规则",
					},
					{
						lanhuimage: require('./static/images/ic_cj_xq.png'),
						lanhutext: "奖品详情",
					},
					{
						lanhuimage: require('./static/images/ic_cj_jl.png'),
						lanhutext: "抽奖记录",
					},
					{
						lanhuimage: require('./static/images/ic_cj_fx_tj.png'),
						lanhutext: "分享推荐",
					},
					{
						lanhuimage: require('./static/images/ic_cj_ljgd.png'),
						lanhutext: "了解更多",
					},
				],
				constants: {},
				rollerValue: 11111,
				showLandscape: false,
				showBottomPop: false,
				goodsLists: [],
				userInfo: {},
				lotteryList: [],
				switchIndex: 0,
				drawList: [],
				mid: 0,
				hours: 0,
				minutes: 0,
				seconds: 0,
				showCount: true,
				winhours: 0,
				winminutes: 0,
				winseconds: 0,
				winshowCount: true,
				inputNumberVal: 1,
				winList: [],
				win_cycle_id: 0,
				cycle: 0,
				userScore: 0,
				timer: null,
				info: []
			};
		},
		components: {
			fuiHorizontalScroll,
			fuiLazyload,
			fuiProgress,
			fuiDigitalRoller,
			fuiLandscape,
			fuiBottomPopup,
			fuiInputNumber,
		},
		onLoad(opt) {
			var that = this
			this.opt = app.getopts(opt);
			this.mid = uni.getStorageSync('mid')
			this.getUserInfo()
			this.getGoodsList()
		},
		methods: {



			getUserInfo() {
				const that = this;
				app.get('ApiMy/usercenter', {}, function(data) {
					that.userInfo = data.pagecontent[0].data.userinfo
				})
			},
			getGoodsList() {
				const that = this;
				app.get('ApiLottery/getTurntable', {
					id: that.opt.id
				}, function(res) {
					that.info = res.info
					// 检查res.jxarr是否为有效数组，避免报错
					if (Array.isArray(res.jxarr) && res.jxarr.length > 0) {
						// 使用slice(0, -1)截取从第一个元素到倒数第二个元素，移除最后一个
						that.goodsLists = res.jxarr.slice(0, -1);
					} else {
						// 处理数组为空或不是数组的情况，避免赋值undefined
						that.goodsLists = [];
					}
				})
			},

			cj() {
				this.showBottomPop = true
			},
			getLottery() {
				const that = this;
				app.get('ApiLottery/drawWinLottery', {}, function(data) {
					// 计算进度的值 同时过滤掉already_purchased_count小于people的值 因为大于之后 即进度超过1
					that.lotteryList = data.data.map(item => {
						return {
							...item,
							progressVal: Math.ceil((item.already_purchased_count / item.people) * 100)
						}
					}).filter(item => item.already_purchased_count <= item.people)
					if (that.lotteryList.length > 0) {
						that.rollerValue = that.lotteryList[that.switchIndex]?.number_string.replace(/,/g, "")
					} else {
						that.rollerValue = 12345
					}

					// 倒计时时间计算
					that.getTime()
				})
			},
			getTime() {
				console.log("--------------" + this.info.starttime)
				this.showCount = false
				const currentTime = new Date();
				const targetTime = new Date(this.info?.starttime);
				const remainingTime = targetTime - currentTime;
				this.hours = Math.floor(remainingTime / (1000 * 60 * 60));
				this.minutes = Math.floor((remainingTime % (1000 * 60 * 60)) / (1000 * 60));
				this.seconds = Math.floor((remainingTime % (1000 * 60)) / 1000);
				console.log('remainingTime', remainingTime, 'hours', this.hours, 'minutes', this.minutes, 'seconds', this
					.seconds)
				this.$nextTick(() => {
					this.showCount = true
				})
			},
			imgView(url) {
				uni.previewImage({
					urls: [url], //需要预览的图片http链接列表，多张的时候，url直接写在后面就行了
					current: '', // 当前显示图片的http链接，默认是第一个
					success: function(res) {},
					fail: function(res) {},
					complete: function(res) {},
				})
			},
			getDraw() {
				const that = this;
				app.get('ApiLottery/getUserOpenWinLog', {}, function(res) {
					that.drawList = res.data[0].data[0]
				})
			},
			handleClickItem(item) {
				switch (item.lanhutext) {
					case this.$t('str_12'):
						this.showLandscape = true
						break;
					case this.$t('str_13'):
						uni.navigateTo({
							url: '/pagesExt/sign/prize-list'
						})
						break;
					case this.$t('str_14'):
						uni.navigateTo({
							url: '/pagesExt/sign/lottery'
						})
						break;
					case '分享推荐':
						break;
					case '了解更多':
						break;
				}
			},
			openShowBottomPop(item) {
				const that = this;
				that.win_cycle_id = item.id
				that.cycle = item.cycle
				that.userScore = item.usescore
				that.inputNumberVal = 1
				that.showBottomPop = true
			},
			handleSumit() {
				if (this.lotteryList.length == 0) {
					uni.showToast({
						icon: 'none',
						title: '请重新尝试'
					})
					return
				}
				const that = this;
				app.post('ApiLottery/winningNumbers', {
					number: that.inputNumberVal,
					win_number: that.inputNumberVal,
					win_cycle_id: that.win_cycle_id,
					cycle: that.cycle,
					mid: that.mid
				}, function(res) {
					if (res.status == 1) {
						uni.showToast({
							icon: 'none',
							title: '参与成功'
						})
						let cycleId = that.win_cycle_id;
						that.$store.dispatch('updateAndCheckCycle', {
							cycleId,
							count: res.data.purchaseCount
						});
						that.getWinLog()
						that.getUserInfo()
					} else {
						uni.showToast({
							icon: 'none',
							title: '参与失败'
						})
					}
					that.showBottomPop = false
				})
			},
			handleClickMorePrize() {
				uni.navigateTo({
					url: '/pagesExt/sign/prize-list'
				})
			},
			handleClickLottery() {
				uni.navigateTo({
					url: '/pagesExt/sign/lottery-record'
				})
			},
			handleClickSwitchBtn() {
				uni.navigateTo({
					url: `/pagesExt/sign/list`
				})
				// if (this.switchIndex == this.lotteryList.length - 1) {
				// 	this.switchIndex = 0
				// 	this.rollerValue = this.lotteryList[this.switchIndex].number_string.replace(/,/g, "")
				// 	this.getTime()
				// 	return
				// }
				// this.switchIndex++
				// this.rollerValue = this.lotteryList[this.switchIndex].number_string.replace(/,/g, "")
				// this.getTime()
			},
			handleClickDetail(item) {
				uni.navigateTo({
					url: `/pagesExt/sign/prize-details?id=${item.id}`
				})
			}

		},
	};
</script>
<style>
	.page {
		height: 100vh;
		background-color: #9A45E2;
	}

	.text1 {
		max-width: 100%;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.uni-countdown /deep/ .uni-countdown__number {
		font-size: 25rpx !important;
		font-weight: 500;
		font-family: Source Han Sans CN;
	}

	.lotteryText {
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 500;
		font-size: 30rpx;
		color: #333333;
		line-height: 35rpx;
		text-align: left;
		font-style: normal;
		text-transform: none;
	}

	.qiehuanBox {
		height: 50rpx;
		display: flex;
		padding: 0 10rpx;
		justify-content: center;
		align-items: center;
		border-radius: 6rpx;
		color: #fff;
		opacity: 0.6;
		background-color: #62269C;
	}

	.jifenText {
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 500;
		font-size: 28rpx;
		color: #272727;
		line-height: 33rpx;
		text-align: left;
		font-style: normal;
		text-transform: none;
	}

	.jifenSubText {
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 400;
		font-size: 22rpx;
		color: #8B919C;
		line-height: 26rpx;
		text-align: left;
		font-style: normal;
		text-transform: none;
		margin-top: 10rpx;
	}

	.jifenNumber {
		font-family: D-DIN-DIN, D-DIN-DIN;
		font-weight: bold;
		font-size: 50rpx;
		color: #FB044B;
		line-height: 59rpx;
		text-align: left;
		font-style: normal;
		text-transform: none;
	}

	.sumitBox {
		width: 686rpx;
		height: 79rpx;
		background: #A743C9;
		border-radius: 12rpx 12rpx 12rpx 12rpx;
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 400;
		font-size: 28rpx;
		color: #FFFFFF;
		line-height: 33rpx;
		text-align: left;
		font-style: normal;
		text-transform: none;
	}

	.popMsgBox {
		position: absolute;
		top: 110rpx;
		padding: 10rpx 30rpx;
		height: 55rpx;
		background: #FFFFFF;
		border-radius: 12rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		font-family: Source Han Sans CN;
		font-weight: 400;
		font-size: 24rpx;
		color: #4C4945;
	}

	.cf9 {
		font-family: Source Han Sans CN;
		font-weight: 500;
		font-size: 30rpx;
		color: #F9254C;
	}

	.unit {
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 400;
		font-size: 28rpx;
		color: #8B919C;
		line-height: 33rpx;
		text-align: left;
		font-style: normal;
		text-transform: none;
	}

	.shengyu {
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 400;
		font-size: 28rpx;
		color: #272727;
		line-height: 33rpx;
		text-align: left;
		font-style: normal;
		text-transform: none;
	}

	.jifen {
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 400;
		font-size: 28rpx;
		color: #8B919C;
		line-height: 33rpx;
		text-align: left;
		font-style: normal;
		text-transform: none;
	}

	.zhanwei {
		width: 750rpx;
		height: 12rpx;
		background: #F2F3F5;
		border-radius: 0rpx 0rpx 0rpx 0rpx;
	}

	.custom__wrap_contont_input {
		width: 686rpx;
		height: 96rpx;
		background: #F6F8FC;
		border-radius: 12rpx 12rpx 12rpx 12rpx;
		padding: 0 66rpx;
	}

	.custom__wrap_contont_name {
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 400;
		font-size: 28rpx;
		color: #8B919C;
		line-height: 33rpx;
		text-align: left;
		font-style: normal;
		text-transform: none;
	}

	.shengyujifen {
		width: 686rpx;
		height: 137rpx;
		background: #FFF7FC;
		border-radius: 12rpx 12rpx 12rpx 12rpx;
		border: 1rpx solid #F6DCE5;
	}

	.fui-custom__wrap {
		width: 100%;
		height: 739rpx;
		display: flex;
		// align-items: center;
		// justify-content: center;
		// 
	}

	.custom__wrap_header {
		width: 100%;
		padding: 30rpx 32rpx;
	}

	.custom__wrap_contont {
		padding: 0rpx 32rpx;
	}

	.block_1 {
		height: 900rpx;
		background: url('@/static/images/lottery/bj.png') 100% no-repeat;
		background-size: 100% 100%;
		width: 750rpx;
		position: relative;
	}

	.flex-col {
		display: flex;
		flex-direction: column;
	}

	.flex {
		display: flex;
	}

	.flex1 {
		flex: 1
	}

	.justifyContent {
		justify-content: center;
	}

	.justifyEnd {
		justify-content: end;
		justify-content: flex-end;
	}

	.itemsCenter {
		align-items: center;
	}

	.justifySpace {
		justify-content: space-around;
	}

	.titleImage {
		position: absolute;
		top: 50rpx;
		background: url('./static/images/ic_cj_bt.png') 100% no-repeat;
		background-size: 100% 100%;
		width: 420rpx;
		height: 133rpx;
	}

	.btnImageText {
		background: url('./static/images/ic_cy_cj.jpg') 100% no-repeat;
		background-size: 100% 100%;
		width: 207rpx;
		height: 41rpx;
		position: absolute;
		bottom: 130rpx;
	}

	.relative {
		position: relative;
	}

	.timeImage {
		background: url('./static/images/ic_djs.png') 100% no-repeat;
		background-size: 100% 100%;
		width: 630rpx;
		height: 73rpx;
		position: absolute;
		top: 300rpx;

	}

	.timeText {
		font-family: Source Han Sans CN;
		font-weight: bold;
		font-size: 28rpx;
		color: #62269C;
		max-width: 250rpx;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		margin-right: 10rpx;
	}

	.digitBoxAb {
		position: absolute;
		bottom: 290rpx;
		width: 550rpx;
		justify-content: space-between;
		padding: 0 12rpx 0 17rpx;
	}

	.digitBox {
		background: url('./static/images/ic_cj_sz_bj.png') 100% no-repeat;
		background-size: 100% 100%;
		width: 93rpx;
		height: 112rpx;
		font-size: 48rpx;
		color: #62269C;
		font-family: Source Han Sans CN;
		font-weight: bold;
	}

	.ml2 {
		margin-left: 4rpx;
	}

	.ml5 {
		margin-left: 15rpx;
	}

	.ml14 {
		margin-left: 28rpx;
	}

	.ml17 {
		margin-left: 34rpx;
	}

	.mr17 {
		margin-right: 34rpx;
	}

	.pl17 {
		padding-left: 34rpx;
	}

	.pr17 {
		padding-right: 34rpx;
	}

	.mr14 {
		margin-right: 28rpx;
	}

	.mt10 {
		margin-top: 20rpx;
	}

	.mt20 {
		margin-top: 40rpx;
	}

	.fui-list {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.fui-list--item {
		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: column;
		margin-right: 24rpx;
		width: 213rpx;
		height: 216rpx;
		background: #FEEAC9;
		box-shadow: 0rpx 10rpx 21rpx 0rpx rgba(98, 38, 156, 0.36);
		border-radius: 20rpx;
	}

	.fui-list--item:last-child {
		margin-right: 0;
	}

	/* #ifndef APP-NVUE */
	::-webkit-scrollbar {
		width: 0 !important;
		height: 0 !important;
		color: transparent !important;
		display: none;
	}

	/* #endif */
	.prizeTitle {
		font-family: Source Han Sans CN;
		font-weight: bold;
		font-size: 28rpx;
		color: #FFFFFF;
	}

	.prizeSubTitle {
		font-family: Source Han Sans CN;
		font-weight: 400;
		font-size: 22rpx;
		color: #FFFFFF;
		opacity: 0.5;
	}

	.back {
		/* 	background: url('@/static/img/shortvideo_arrowright.png') 100% no-repeat; */
		background-size: 100% 100%;
		width: 20rpx;
		height: 30rpx;
		margin-left: 5rpx;
		display: block;
	}

	.drawImage {
		background: url('https://backend.ssy996.com/static/img/1.png') 100% no-repeat;
		background-size: 100% 100%;
		width: 699rpx;
		height: 317rpx;
	}

	.text170 {
		// width: 170rpx;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.text200 {
		width: 200rpx;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		text-align: center;
	}

	.drawTitleBox {
		position: absolute;
		top: 39rpx;
		left: 65rpx;
		right: 65rpx;
	}

	.drawTitle {
		font-family: Source Han Sans CN;
		font-weight: bold;
		font-size: 30rpx;
		color: #4D4D4D;
	}

	.drawSubTitle {
		font-family: Source Han Sans CN;
		font-weight: 400;
		font-size: 22rpx;
		color: #B5B2AF;
		align-items: center;
		display: flex;
	}

	.progressBox {
		position: absolute;
		bottom: 120rpx;
		width: 637rpx;
	}

	.integralBox {
		width: 699rpx;
		height: 90rpx;
		background: #62269C;
		border-radius: 20rpx;
		position: absolute;
		bottom: -20rpx;
	}

	.integralText {
		font-family: Source Han Sans CN;
		font-weight: 400;
		font-size: 28rpx;
		color: #FFFFFF;
		opacity: 0.6;
		max-width: 200rpx;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.integralNumber {
		font-family: Source Han Sans CN;
		font-weight: bold;
		font-size: 36rpx;
		color: #FFFFFF;
	}

	.winningNumberImage {
		background: url('./static/images/juxing.png') 100% no-repeat;
		background-size: 100% 100%;
		width: 699rpx;
		height: 167rpx;
	}

	.winningBox {
		position: absolute;
		top: 25rpx;
		width: 699rpx;
		padding: 0 34rpx;
	}

	.winningText {
		font-family: Source Han Sans CN;
		font-weight: 400;
		font-size: 28rpx;
		color: #4D4D4D;
	}

	.radiuBox {
		width: 34rpx;
		height: 34rpx;
		background: #F9254C;
		border-radius: 50%;
		display: flex;
		justify-content: center;
		align-items: center;
		font-family: D-DIN;
		font-weight: bold;
		font-size: 24rpx;
		color: #FFFFFF;

	}

	.imageBox {
		width: 93rpx;
		height: 93rpx;
	}

	.imageBoxText {
		font-family: Source Han Sans CN;
		font-weight: 400;
		font-size: 24rpx;
		color: #FFFFFF;
		max-width: 100%;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.explain {
		margin-top: 70rpx;
		padding-bottom: 44rpx;
		font-family: Source Han Sans CN;
		font-weight: 400;
		font-size: 22rpx;
		color: #FFFFFF;
		opacity: 0.5;
		padding: 0 30rpx;
	}

	.landscapeText {
		position: absolute;
		top: 15rpx;
		font-family: PingFang SC, PingFang SC;
		font-weight: 500;
		font-size: 36rpx;
		color: #FFFFFF;
		font-style: normal;
	}

	.paragraphBg {
		background: url('./static/images/yapingchuang.png') 100% no-repeat;
		background-size: 100% 100%;
		width: 636rpx;
		height: 674rpx;
	}

	.paragraphBox {
		position: absolute;
		margin: 130rpx 54rpx;

	}

	.paragraphTitle {
		font-family: PingFang SC, PingFang SC;
		font-weight: 500;
		font-size: 28rpx;
		color: #000000;
		line-height: 45rpx;
		text-align: left;
		font-style: normal;
		text-transform: none;
	}

	.paragraphSubTitle {
		font-family: PingFang SC, PingFang SC;
		font-weight: 400;
		font-size: 28rpx;
		color: #333333;
		line-height: 45rpx;
		text-align: left;
		font-style: normal;
		text-transform: none;
		margin-top: 8rpx;
	}

	.boxScrol {
		height: 480rpx;
		overflow: auto;
	}
</style>