<template>
	<scroll-view class="page" scroll-y="true">
		<view class="relative">
			<view class="block_1"></view>
			<view class="flex flex1 justifyContent">
				<view class="titleImage"></view>
			</view>
			<view class="flex flex1 justifyContent">
			  <view class="timeImage flex justifyContent itemsCenter">
			    <!-- 活动未结束：显示倒计时 -->
			    <template v-if="showCount && !isActivityEnd">
			      <text class="timeText">开奖倒计时:</text>
			      <uni-countdown 
			        :showDay="hours >= 24 ? true : false" 
			        class="timeText"
			        backgroundColor="" 
			        color="#62269C" 
			        splitorColor="#62269C" 
			        :hour="hours" 
			        :minute="minutes"
			        :second="seconds" 
			      />
			    </template>
			    <!-- 活动已结束：显示“当前活动结束” -->
			    <template v-else>
			      <text class="timeText activity-end-text">当前活动结束</text>
			    </template>
			  </view>
			</view>
			<view class="flex flex1 justifyContent">
				<view class="flex flex1 digitBoxAb">
					<view :class="['digitBox']" v-for="(item, index) in 5" :key="index"></view>
					<view style="position: absolute;">
						<fui-digital-roller :value="rollerValue" width="93" height="112" size="48"
							:disabled="!isSpinning"></fui-digital-roller>
					</view>
				</view>
			</view>
			<view class="flex flex1 justifyContent" @click="cj" :class="{ disabled: isSpinning || !canDraw }">
				<view class="btnImageText"></view>
			</view>
		</view>
		<view class="flex-col mt10">
			<view class="flex itemsCenter ml14 mr14">
				<view class="prizeTitle flex flex1">
					<text>奖品展示</text>
				</view>
				<!-- <view class="flex prizeSubTitle flex1 justifyEnd itemsCenter" @click="handleClickMorePrize">
					更多奖品
					<text class="back"></text>
				</view> -->
			</view>
			<view class="mt10 ml14">
				<fui-horizontal-scroll scrollWidth='0' scrollBarWidth="0" scrollHeight="0" scrollBarColor="#62269C">
					<view class="fui-list">
						<view class="fui-list--item" @click="handleClickDetail(item)"
							v-for="(item, index) in goodsLists" :key="index">
							<fui-lazyload radius="14" :width="100" :height="100" :src="item.pic || defaultPrizePic"
								mode="aspectFill" />
							<!-- <view class="prizeName mt10 text-center text-white font-bold">{{ item.mc }}</view>
							<view class="prizeSurplus mt5 text-center text-white text-sm" v-if="item.jx != 0">
								剩余: {{ getPrizeSurplus(item.jx) }}份
							</view> -->
						</view>
					</view>
				</fui-horizontal-scroll>
			</view>

			<view>
				<view class="flex mt10 flex-col justifyContent itemsCenter relative" @click="openShowBottomPop">
					<view class="drawImage"></view>
					<view class="drawTitleBox flex itemsCenter">
						<view class="drawTitle text170">
							开奖进度
						</view>
						<view class="drawSubTitle text1 ml5">
							{{ info.name || '测试活动' }}
						</view>
					</view>
					<view class="popMsgBox mr17 ">
						<text class="text200">开奖所需人数</text>
						<text class="ml5 cf9">{{ info.need_people || 0 }}</text>
					</view>
					<!-- 动态进度条：基于参与人数/所需人数计算百分比 -->
					<view class="progressBox">
						<!-- 计算进度：参与人数 / 所需人数 * 100，上限100% -->
						<fui-progress :height="16"
							:percent="Math.min(100, Math.floor((info.cjnum || 0) / (info.need_people || 100) * 100))"
							background="rgba(249, 37, 76, 0.1)" activeColor="#62269C" showInfo />
					</view>
					<view style="position: absolute;bottom: 80rpx;width: 637rpx;">
						参与人数: {{ info.cjnum || 0 }} / {{ info.need_people || 0 }}
					</view>
					<view class="integralBox flex itemsCenter justifySpace">
						<view class="flex itemsCenter">
							<text class="integralText">剩余绿分</text>
							<text class="integralNumber ml14">{{ userInfo.score || 0 }}</text>
						</view>
						<view class="flex itemsCenter">
							<text class="integralText">我的奖券</text>
							<text class="integralNumber ml14">{{ myTicketCount || 0 }}</text>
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
						<!-- 改造后的号码展示区域（增加无记录提示） -->
						<!-- 中奖号码展示区域 -->
						<view class="flex itemsCenter mt10">
							<!-- 场景1：无记录/字段全空 → 暂无开奖记录 -->
							<view v-if="!hasWinningRecord" class="flex mr10 text-gray-400">
								暂无开奖记录
							</view>

							<!-- 场景2：有记录但未开奖（win_time为空）→ 未开奖 -->
							<view v-else-if="isUnopened" class="flex mr10 text-gray-400">
								未开奖
							</view>

							<!-- 场景3：有记录且已开奖但无中奖信息 → 没有中奖信息 -->
							<view v-else-if="!hasWinningInfo" class="flex mr10 text-gray-400">
								没有中奖信息
							</view>

							<!-- 场景4：有记录、已开奖、有中奖信息 → 显示号码 -->
							<view v-else class="flex mr10">
								<view class="lottery-number-item"
									v-for="(num, idx) in splitWinningNumber(lastWinningNumber)" :key="idx">
									<text class="lottery-number-text">{{ num }}</text>
								</view>
							</view>

							<!-- 仅在“已开奖且有中奖信息”时显示时间 -->
							<view v-if="hasWinningRecord && !isUnopened && hasWinningInfo"
								class="flex text-gray-400 text-sm flex1 justifyEnd">
								{{ lastWinningTime || '' }}
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="flex flex1 mt20">
			<view class="flex-col itemsCenter justifyContent" style="width: 33%;" @click="handleClickItem(item)"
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
			<text>{{ info.guize || '暂无活动规则' }}</text>
		</view>
		<!-- 规则弹窗 -->
		<fui-landscape :show="showLandscape" @close="showLandscape = false">
			<view class="relative paragraphBg">
				<view class="flex itemsCenter justifyContent">
					<text class="landscapeText">{{ info.name || '活动规则' }}</text>
				</view>
				<view class="flex-col paragraphBox boxScrol">
					<view class="flex-col">
						<view class="paragraphTitle">
							一、活动时间
						</view>
						<view class="paragraphSubTitle">
							{{ formatTime(info.starttime) }} - {{ formatTime(info.endtime) }}
						</view>
					</view>
					<view class="flex-col mt20">
						<view class="paragraphTitle">
							二、参与规则
						</view>
						<view class="paragraphSubTitle ">
							<rich-text
								:nodes="info.guize || '1. 消耗' + (info.use_type == 1 ? '积分' : '余额') + info.usescore + '参与一次\\n2. 每人限参与' + info.pertotal + '次，每日限参与' + info.perday + '次\\n3. 分享活动可增加参与次数'"></rich-text>
						</view>
					</view>
					<view class="flex-col mt20">
						<view class="paragraphTitle">
							三、奖品说明
						</view>
						<view class="paragraphSubTitle" v-for="(item, idx) in goodsLists" :key="idx"
							v-if="item.jx != 0">
							{{ idx + 1 }}. {{ item.mc }} - 剩余{{ getPrizeSurplus(item.jx) }}份
						</view>
					</view>
				</view>
			</view>
		</fui-landscape>
		<!-- 购买奖券弹窗 -->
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
						购买奖券数（1-{{ info.perday + shareLog.adddaytimes }}张）
					</view>
					<view class="custom__wrap_contont_input flex itemsCenter justifyContent mt20">
						<fui-input-number v-model="inputNumberVal" height="96" width="500" :size="50"
							backgroundColor="#F6F8FC" signColor="#333" color="#333" :max="maxTicketNum"
							:min="1"></fui-input-number>
					</view>
					<view class="flex justifyContent flex1 mt20">
						<view class="flex flex1 shengyu">
							剩余参与次数
						</view>
						<view class="flex jifen text-red-500 font-bold">
							{{ remaintimes }}次 / 今日可参与{{ info.perday + shareLog.adddaytimes }}次
						</view>
					</view>
					<view class="flex justifyContent flex1 mt20">
						<view class="flex flex1 shengyu">
							剩余绿分
						</view>
						<view class="flex jifen">
							<text>剩余</text>
							<text
								style="padding: 0 10rpx; color: #FB044B; font-weight: bold;">{{ userInfo.score || 0 }}</text>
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
									1张奖券/{{userScore}}积分
								</view>
							</view>
							<view class="flex itemsCenter">
								<text class="jifenNumber">{{ inputNumberVal * userScore }}</text>
								<text class="unit ml5">绿分</text>
							</view>
						</view>
					</view>
				</view>
				<view class="flex justifyContent mt20">
					<view class="sumitBox flex justifyContent itemsCenter" @click="handleSumit"
						:class="{ disabled: !canSubmit }">
						确定
					</view>
				</view>
			</view>
		</fui-bottom-popup>
		<!-- 中奖结果弹窗 -->
		<uni-popup ref="winPopup" type="center" :mask-click="false">
			<view class="win-popup-container">
				<!-- 	<image src="./static/images/win_bg.png" class="win-bg" mode="widthFix"></image> -->
				<view
					class="win-content absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
					<text class="win-title text-3xl font-bold text-red-500 mb-10">恭喜中奖!</text>
					<text class="win-prize text-2xl text-gray-800 mb-10">获得 {{ winPrizeName || '神秘大奖' }}</text>
					<text class="win-number text-xl text-gray-600 mb-15">奖券号码:
						{{ winTicketNumber || '----' }}</text>
					<view class="flex justify-center">
						<image :src="winQrCode || './static/images/default_qr.png'" class="win-qr" mode="widthFix">
						</image>
					</view>
					<text class="win-tip text-sm text-gray-400 mt-10">核销码有效期7天，请及时使用</text>
					<view class="win-btn mt-20" @click="closeWinPopup">
						确定
					</view>
				</view>
			</view>
		</uni-popup>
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
					// {
					// 	lanhuimage: require('./static/images/ic_cj_xq.png'),
					// 	lanhutext: "奖品详情",
					// },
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
				rollerValue: '11111', // 奖券号码（字符串类型，适配5位数字）
				showLandscape: false,
				showBottomPop: false,
				goodsLists: [],
				userInfo: {},
				info: {}, // 活动信息
				mid: 0,
				hours: 0,
				minutes: 0,
				seconds: 0,
				showCount: true,
				inputNumberVal: 1,
				userScore: 500, // 单张奖券消耗积分
				timer: null,
				isSpinning: false, // 轮盘旋转状态
				remaindaytimes: 0, // 今日剩余参与次数
				remaintimes: 0, // 总剩余参与次数
				ychflf: 0,
				shareLog: {
					adddaytimes: 0,
					addtimes: 0,
					extratimes: 0
				}, // 分享增加次数记录
				myTicketCount: 0, // 我的奖券总数
				lastWinningNumber: '', // 上期中奖号码
				lastWinningTime: '', // 上期中奖时间
				drawProgress: 0, // 开奖进度百分比
				maxTicketNum: 0, // 最大购买奖券数
				canDraw: true, // 是否可参与抽奖
				defaultPrizePic: './static/images/default_prize.png', // 默认奖品图片
				// 中奖结果弹窗相关
				winPopupShow: false,
				winPrizeName: '',
				winTicketNumber: '',
				winQrCode: '',
				hasWinningRecord: false, // 是否有有效开奖记录（字段不全为空）
				hasWinningInfo: false, // 是否有中奖信息（已开奖且有号码）
				isUnopened: false ,// 是否未开奖（有记录但win_time为空）
				isActivityEnd: false, // 新增：标识活动是否结束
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
		computed: {
			// 计算是否可提交购买（校验积分和参与次数）
			canSubmit() {
				const totalCost = this.inputNumberVal * (this.userScore || this.ychflf);
				return this.inputNumberVal > 0 &&
					this.inputNumberVal <= this.maxTicketNum &&
					(this.userInfo.score || 0) >= totalCost &&
					this.remaindaytimes >= this.inputNumberVal; // 确保不超过剩余次数
			}
		},
		onUnload() {
			// 清除定时器，避免内存泄漏
			if (this.timer) clearInterval(this.timer);
		},
		onLoad(opt) {
			var that = this;
			this.opt = app.getopts(opt);


			this.getUserInfo();
			this.getGoodsList();
			this.getMyTicketCount();
			this.getLastWinningRecord();

			// 启动倒计时定时器
			if (this.timer) clearInterval(this.timer);
			this.timer = setInterval(() => {
				this.getTime();
			}, 1000);
		},
		methods: {
			// 拆分中奖号码为单个数字数组
			splitWinningNumber(numberStr) {
				if (!numberStr || typeof numberStr !== 'string') return [];
				// 过滤非数字字符，只保留数字
				return numberStr.replace(/\D/g, '').split('');
			},
			// 获取用户信息
			getUserInfo() {
				const that = this;
				app.get('ApiMy/usercenter', {}, function(data) {
					that.userInfo = data.pagecontent[0]?.data?.userinfo || {};

				}, function(err) {
					uni.showToast({
						icon: 'none',
						title: '获取用户信息失败'
					});
				});
			},

			// 获取活动信息（转盘/奖品/参与次数）
			getGoodsList() {
				const that = this;
				app.get('ApiLottery/getTurntable', {
					id: that.opt.id
				}, function(res) {
					if (res.status === 0) {
						uni.showToast({
							icon: 'none',
							title: res.msg
						});
						setTimeout(() => {
							uni.navigateBack();
						}, 1500);
						return;
					}

					that.info = res.info || {};
					that.remaindaytimes = res.remaindaytimes || 0;
					that.remaintimes = res.remaintimes || 0;
					that.maxTicketNum = that.remaindaytimes;
					that.shareLog = res.sharelog || {
						adddaytimes: 0,
						addtimes: 0,
						extratimes: 0
					};
					that.userScore = res.info.usescore || 1300; // 替换默认值为1300（或接口返回值）

					// 处理奖品列表（过滤谢谢参与，补充默认图片）
					if (Array.isArray(res.jxarr) && res.jxarr.length > 0) {
						that.goodsLists = res.jxarr.filter(item => item.jx != 0).map(item => ({
							...item,
							pic: item.pic || that.defaultPrizePic
						}));
					} else {
						that.goodsLists = [];
					}

					// 计算最大可购买奖券数（不超过今日剩余次数和5张限制）


					// 计算开奖进度（假设达到指定人数开奖，这里用参与人数/所需人数）
					that.info.need_people = that.info.need_people || 100; // 默认100人开奖
					that.drawProgress = Math.min(100, Math.ceil((that.info.cjnum || 0) / that.info.need_people *
						100));

					// 校验是否可参与抽奖
					that.canDraw = true;
					console.log(that.canDraw)
					// 初始化倒计时
					that.getTime();
				}, function(err) {
					uni.showToast({
						icon: 'none',
						title: '获取活动信息失败'
					});
				});
			},

			// 获取我的奖券总数
			getMyTicketCount() {
				const that = this;
				app.get('ApiLottery/getUserOpenWinLog', {
					id: that.opt.id
				}, function(res) {
					that.myTicketCount = res.data?.list?.length || 0;
				}, function(err) {
					console.log('获取奖券数失败:', err);
				});
			},

			// 获取上期中奖记录
			getLastWinningRecord() {
				const that = this;
				app.get('ApiLottery/winlogList', {
					id: that.opt.id,
					page: 1,
					limit: 1
				}, function(res) {
					// 重置状态
					that.hasWinningRecord = false;
					that.hasWinningInfo = false;
					that.isUnopened = false;
					that.lastWinningNumber = '';
					that.lastWinningTime = '';

					if (res.data?.list?.length > 0) {
						const latestRecord = res.data.list[0];
						console.log(latestRecord)
						// 判断核心字段是否全空（win_time、winning_number、period 都为空）
						const isAllFieldEmpty = !latestRecord.win_time;
						console.log(isAllFieldEmpty)
						if (isAllFieldEmpty) {
							// 字段全空 → 视为无开奖记录
							that.hasWinningRecord = false;
						} else {
							// 有有效记录（字段不全空）
							that.hasWinningRecord = true;

							// 判断是否未开奖（win_time为空）
							if (!latestRecord.win_time) {
								that.isUnopened = true; // 未开奖
								that.lastWinningTime = '未开奖';
							} else {
								// 已开奖：判断是否有中奖信息
								that.isUnopened = false;
								that.lastWinningTime = that.formatTime(latestRecord.win_time) || '';
								// 有中奖号码则视为有中奖信息
								that.hasWinningInfo = !!latestRecord.winning_number && latestRecord.winning_number
									.trim() !== '';
								that.lastWinningNumber = latestRecord.winning_number || '';
							}
						}
					} else {
						// 无记录 → 暂无开奖记录
						that.hasWinningRecord = false;
					}
				}, function(err) {
					console.log('获取中奖记录失败:', err);
					that.hasWinningRecord = false;
				});
			},

			// 点击抽奖按钮（数字轮盘动画 + 打开购买弹窗）
			cj() {
				if (this.isSpinning || !this.canDraw) return;

				this.isSpinning = true;
				this.spinDuration = 2000; // 轮盘旋转时长2秒

				// 生成随机5位数字，模拟轮盘滚动
				let tempValue = '99999';
				this.rollerValue = tempValue;

				// 模拟滚动动画（每300毫秒更新一次随机数）
				const spinTimer = setInterval(() => {
					tempValue = Math.floor(Math.random() * 90000) + 10000 + '';
					this.rollerValue = tempValue;
				}, 300);

				// 动画结束后定格并打开购买弹窗
				setTimeout(() => {
					clearInterval(spinTimer);
					this.rollerValue = Math.floor(Math.random() * 90000) + 10000 + ''; // 定格随机数

					this.$nextTick(() => {
						this.inputNumberVal = 1; // 强制设为1
						this.$nextTick(() => { // 二次确保组件更新
							this.showBottomPop = true;
							this.isSpinning = false;
						});
					});
				}, this.spinDuration);
			},

			// 提交购买奖券
			handleSumit() {
				if (!this.canSubmit) return;

				const that = this;
				uni.showLoading({
					title: '提交中...'
				});
				app.post('ApiLottery/drawWinLottery', {
					id: that.opt.id,
					number: that.inputNumberVal,
					mid: that.mid
				}, function(res) {
					uni.hideLoading();
					if (res.status === 1) {
						uni.showToast({
							title: '购买成功',
							icon: 'success'
						});

						// 更新奖券号码显示（显示第一张奖券号码）
						that.rollerValue = res.data.tickets[0] || '';

						// 更新我的奖券数
						that.myTicketCount += that.inputNumberVal;

						// 更新剩余参与次数
						that.remaindaytimes -= that.inputNumberVal;
						that.maxTicketNum = Math.min(5, that.remaindaytimes);

						// 关闭弹窗
						that.showBottomPop = false;

						// 校验是否达到开奖人数，若达到则自动开奖
						if ((that.info.cjnum || 0) + that.inputNumberVal >= (that.info.need_people || 100)) {
							that.drawWinningNumbers();
						}
					} else {
						uni.showToast({
							icon: 'none',
							title: res.msg || '购买失败'
						});
					}
				}, function(err) {
					uni.hideLoading();
					uni.showToast({
						icon: 'none',
						title: '网络异常，请重试'
					});
				});
			},

			// 开奖（抽取中奖号码）
			drawWinningNumbers() {
				const that = this;
				uni.showLoading({
					title: '开奖中...'
				});

				app.post('ApiLottery/winningNumbers', {
					id: that.opt.id,
					mid: that.mid
				}, function(res) {
					uni.hideLoading();
					if (res.status === 1) {
						// 更新上期中奖记录
						that.lastWinningNumber = res.data.winning_number || '';
						that.lastWinningTime = that.formatTime(Date.now() / 1000) || '';

						// 检查当前用户是否中奖
						that.checkUserWin(res.data.winning_number);
					} else {
						uni.showToast({
							icon: 'none',
							title: res.msg || '开奖失败'
						});
					}
				}, function(err) {
					uni.hideLoading();
					uni.showToast({
						icon: 'none',
						title: '网络异常，请重试'
					});
				});
			},

			// 检查当前用户是否中奖
			checkUserWin(winningNumber) {
				const that = this;
				app.get('ApiLottery/getUserOpenWinLog', {
					id: that.opt.id
				}, function(res) {
					const winRecord = res.data?.list?.find(item => item.winning_number === winningNumber);
					if (winRecord) {
						// 中奖，显示中奖弹窗
						that.winPrizeName = winRecord.prize_name || '';
						that.winTicketNumber = winningNumber || '';
						that.winQrCode = winRecord.hexiaoqr || '';
						that.$refs.winPopup.open();
					} else {
						// 未中奖，提示开奖结果
						uni.showModal({
							title: '开奖结果',
							content: `中奖号码：${winningNumber}\n感谢参与，下次好运！`,
							showCancel: false
						});
					}
				});
			},

			// 关闭中奖弹窗
			closeWinPopup() {
				this.$refs.winPopup.close();
			},

			// 格式化时间戳为日期字符串
			formatTime(timestamp) {
				if (!timestamp) return '';
				const date = new Date(timestamp * 1000);
				return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
			},

			// 计算奖品剩余数量
			getPrizeSurplus(prizeId) {
				const total = this.info[`j${prizeId}sl`] || 0;
				const used = this.info[`j${prizeId}yj`] || 0;
				return Math.max(0, total - used);
			},

			// 倒计时计算
			 getTime() {
			    if (!this.info?.endtime) {
			      this.showCount = false;
			      this.isActivityEnd = true; // 无结束时间也视为活动结束
			      return;
			    }
			
			    const currentTime = new Date().getTime() / 1000;
			    const targetTime = this.info.endtime;
			    const remainingTime = targetTime - currentTime;
			
			    if (remainingTime <= 0) {
			      this.showCount = false;
			      this.isActivityEnd = true; // 标记活动结束
			      this.hours = 0;
			      this.minutes = 0;
			      this.seconds = 0;
			      this.canDraw = false; // 活动结束，不可参与
			      return;
			    }
			    // 活动未结束
			    this.isActivityEnd = false;
			    // 计算时、分、秒
			    this.hours = Math.floor(remainingTime / 3600);
			    this.minutes = Math.floor((remainingTime % 3600) / 60);
			    this.seconds = Math.floor(remainingTime % 60);
			
			    this.$nextTick(() => {
			      this.showCount = true;
			    });
			  },

			// 查看奖品详情
			handleClickDetail(item) {
				uni.navigateTo({
					url: `/pagesExt/sign/prize-details?id=${item.jx}&hid=${this.opt.id}`
				});
			},

			// 查看更多奖品
			handleClickMorePrize() {
				uni.navigateTo({
					url: '/pagesExt/sign/prize-list?id=' + this.opt.id
				});
			},

			// 查看历史中奖号码
			handleClickLottery() {
				uni.navigateTo({
					url: '/pagesExt/cj/lottery-record?id=' + this.opt.id
				});
			},

			// 底部功能按钮点击
			handleClickItem(item) {
				switch (item.lanhutext) {
					case "抽奖规则":
						this.showLandscape = true;
						break;
					case "奖品详情":
						uni.navigateTo({
							url: '/pagesExt/sign/prize-list?id=' + this.opt.id
						});
						break;
					case "抽奖记录":
						uni.navigateTo({
							url: '/pagesExt/cj/lottery-record?id=' + this.opt.id
						});
						break;
					case '分享推荐':
						this.shareActivity();
						break;
					case '了解更多':
						uni.showModal({
							title: '提示',
							content: '如需帮助，请联系客服',
							showCancel: false
						});
						break;
				}
			},

			// 打开购买奖券弹窗
			openShowBottomPop() {
				if (!this.canDraw) {
					uni.showToast({
						icon: 'none',
						title: '当前不可参与抽奖'
					});
					return;
				}
				this.inputNumberVal = 1; // 强制设为1
				this.$nextTick(() => { // 等待DOM更新后再打开弹窗
					this.showBottomPop = true;
				});
			},

			// 分享活动（增加参与次数）
			shareActivity() {
				const that = this;
				uni.showLoading({
					title: '分享中...'
				});

				// 调用服务端分享接口（假设存在）
				app.post('ApiLottery/shareActivity', {
					id: that.opt.id,
					mid: that.mid
				}, function(res) {
					uni.hideLoading();
					if (res.status === 1) {
						uni.showToast({
							title: '分享成功，增加1次参与机会'
						});
						// 更新参与次数
						that.remaindaytimes += 1;
						that.maxTicketNum = Math.min(5, that.remaindaytimes);
						that.shareLog.adddaytimes += 1;
					} else {
						uni.showToast({
							icon: 'none',
							title: res.msg || '分享失败'
						});
					}
				}, function(err) {
					uni.hideLoading();
					uni.showToast({
						icon: 'none',
						title: '分享失败，请重试'
					});
				});

				// 微信分享配置
				uni.share({
					title: that.info.sharetitle || that.info.name || '幸运大转盘',
					path: that.info.sharelink || '/pagesExt/cj/index?id=' + that.opt.id,
					imageUrl: that.info.sharepic || that.info.banner,
					success: function() {
						console.log('分享成功');
					},
					fail: function(err) {
						console.log('分享失败:', err);
					}
				});
			}
		},
	};
</script>
<style>
	/* 基础样式不变，新增中奖弹窗样式 */
	.page {
		height: 100vh;
		background-color: #9A45E2;
	}

	/* 彩票号码样式 */
	.lottery-number-item {
		width: 50rpx;
		height: 50rpx;
		background-color: #F9254C;
		/* 红色背景 */
		border-radius: 100%;
		/* 圆角 */
		display: flex;
		justify-content: center;
		align-items: center;
		margin-right: 15rpx;
		/* 号码之间的间距 */
	}

	.lottery-number-item:last-child {
		margin-right: 0;
	}

	.lottery-number-text {
		font-family: D-DIN-DIN, D-DIN-DIN;
		font-weight: bold;
		font-size: 23rpx;
		color: #FFFFFF;
		/* 白色数字 */
		line-height: 1;
	}

	.mr20 {
		margin-right: 40rpx;
	}

	.justifyEnd {
		justify-content: flex-end;
	}

	.disabled .btnImageText,
	.sumitBox.disabled {
		opacity: 0.5;
		pointer-events: none;
	}

	/* 中奖弹窗样式 */
	.win-popup-container {
		width: 600rpx;
		height: 800rpx;
		position: relative;
	}

	.win-bg {
		width: 100%;
		height: 100%;
	}

	.win-content {
		width: 80%;
	}

	.win-qr {
		width: 200rpx;
		height: 200rpx;
	}

	.win-btn {
		width: 200rpx;
		height: 60rpx;
		line-height: 60rpx;
		background-color: #A743C9;
		color: white;
		border-radius: 30rpx;
		margin: 0 auto;
		font-size: 28rpx;
	}

	.prizeName {
		font-size: 24rpx;
	}

	.prizeSurplus {
		font-size: 20rpx;
		opacity: 0.8;
	}

	.disabled .btnImageText {
		opacity: 0.5;
		/* 禁用时透明度降低 */
		pointer-events: none;
		/* 禁止点击事件 */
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
		margin-top: 30rpx;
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
		top: 20rpx;
		font-family: PingFang SC, PingFang SC;
		font-weight: 500;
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