<template>
	<view class="scan-h5-container">
		<!-- 调试面板开关（仅H5显示） -->
		<view v-if="isH5" class="debug-toggle" @tap="toggleDebug">
			<text>{{ showDebug ? '隐藏调试日志' : '显示调试日志' }}</text>
		</view>

		<!-- 调试日志面板 -->
		<view v-if="showDebug" class="debug-panel">
			<scroll-view scroll-y="true" class="debug-log">
				<text v-for="(log, idx) in debugLogs" :key="idx" class="log-item">
					[{{ idx + 1 }}] {{ log }}
				</text>
			</scroll-view>
		</view>

		<!-- 扫码预览区域 -->
		<div id="scanPreview" class="scan-preview"></div>

		<!-- 扫码框遮罩 + 识别中提示 + 返回首页按钮 -->
		<view class="scan-mask">
			<view class="scan-box">
				<view class="scan-line"></view>
				<!-- 识别中提示 -->
				<view v-if="isScanning" class="scanning-tip">识别中...</view>
			</view>
			<text class="scan-tip">请将二维码/条形码对准扫描框</text>
			<!-- 新增：返回首页按钮 -->
			<view class="return-home-btn" @tap="forceGoBack">
				<text>返回首页</text>
			</view>
		</view>

		<!-- 关闭按钮 -->
		<view class="scan-close" @tap="forceGoBack">
			<image :src="pre_url + '/static/img/close.png'" mode="widthFix"></image>
		</view>
	</view>
</template>

<script>
	import { BrowserMultiFormatReader } from '@zxing/browser';
	var app = getApp();

	export default {
		data() {
			return {
				pre_url: app.globalData.pre_url || '',
				codeReader: null,
				isScanning: false,
				videoElement: null,
				mediaStream: null,
				isH5: false,
				showDebug: false,
				debugLogs: [],
				hasRecognized: false,
				lipinset: { needno: 1 },
				loading: false
			};
		},
		onLoad() {
			this.isH5 = typeof window !== 'undefined' && /h5/i.test(uni.getSystemInfoSync().platform);
			this.addDebugLog('页面加载完成，H5环境：' + this.isH5);
			if (this.$options.params?.lipinset) {
				this.lipinset = this.$options.params.lipinset;
				this.addDebugLog('获取到礼品配置：' + JSON.stringify(this.lipinset));
			}
		},
		onShow() {
			this.addDebugLog('页面显示，开始启动扫码');
			this.hasRecognized = false;
			this.startScan(); // 页面显示时重新启动扫码
		},
		onUnload() {
			this.addDebugLog('页面卸载，停止扫码并释放资源');
			this.stopScan(false); // 卸载时不自动返回（避免重复操作）
		},
		methods: {
			addDebugLog(log) {
				const time = new Date().toLocaleTimeString();
				this.debugLogs.push(`[${time}] ${log}`);
				console.log(`[扫码调试] ${log}`);
				if (this.debugLogs.length > 100) this.debugLogs.shift();
			},

			toggleDebug() {
				this.showDebug = !this.showDebug;
				this.addDebugLog(`调试面板${this.showDebug ? '显示' : '隐藏'}`);
			},

			async startScan() {
				let that = this
				if (that.isScanning) {
					that.addDebugLog('扫码已在运行中，跳过启动');
					return;
				}
				that.isScanning = true;
				that.addDebugLog('开始执行扫码初始化流程');

				try {
					// 步骤1：获取DOM
					that.addDebugLog('步骤1：等待DOM渲染完成');
					let previewEl = null;
					for (let i = 0; i < 3; i++) {
						await that.$nextTick();
						previewEl = document.getElementById('scanPreview');
						if (previewEl) break;
						that.addDebugLog(`步骤1：第${i+1}次尝试获取DOM，未找到`);
						await new Promise(resolve => setTimeout(resolve, 100));
					}
					if (!previewEl) throw new Error('步骤1失败：扫码容器DOM未找到');
					that.addDebugLog('步骤1成功：获取到扫码容器DOM');

					// 步骤2：检查API兼容性
					that.addDebugLog('步骤2：检查浏览器摄像头API兼容性');
					let getUserMedia = null;
					if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
						getUserMedia = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
						that.addDebugLog('步骤2：检测到新版getUserMedia API');
					} else if (navigator.webkitGetUserMedia) {
						getUserMedia = navigator.webkitGetUserMedia.bind(navigator);
						that.addDebugLog('步骤2：检测到webkit旧版getUserMedia API');
					} else if (navigator.mozGetUserMedia) {
						getUserMedia = navigator.mozGetUserMedia.bind(navigator);
						that.addDebugLog('步骤2：检测到moz旧版getUserMedia API');
					} else if (navigator.getUserMedia) {
						getUserMedia = navigator.getUserMedia.bind(navigator);
						that.addDebugLog('步骤2：检测到最早期getUserMedia API');
					}
					if (!getUserMedia) throw new Error('步骤2失败：浏览器不支持摄像头API');
					that.addDebugLog('步骤2成功：浏览器支持摄像头API');

					// 步骤3：请求权限
					that.addDebugLog('步骤3：请求摄像头权限');
					try {
						if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
							that.mediaStream = await getUserMedia({
								video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
							});
						} else {
							that.mediaStream = await new Promise((resolve, reject) => {
								getUserMedia({ video: true }, resolve, reject);
							});
						}
						that.addDebugLog('步骤3成功：获取到摄像头媒体流');
					} catch (permErr) {
						throw new Error(`步骤3失败：摄像头权限请求失败 - ${permErr.message}`);
					}

					// 步骤4：挂载视频
					that.addDebugLog('步骤4：创建并挂载视频元素');
					that.videoElement = document.createElement('video');
					that.videoElement.style.width = '100%';
					that.videoElement.style.height = '100%';
					that.videoElement.autoplay = true;
					that.videoElement.muted = true;
					that.videoElement.playsInline = true;
					that.videoElement.srcObject = that.mediaStream;
					previewEl.appendChild(that.videoElement);

					// 等待视频加载
					await new Promise((resolve) => {
						that.videoElement.onloadeddata = () => {
							that.addDebugLog('步骤4：视频流加载完成');
							resolve();
						};
						setTimeout(() => resolve(), 2000);
					});

					// 手动播放
					await that.videoElement.play().catch(err => {
						that.addDebugLog(`步骤4警告：视频自动播放失败 - ${err.message}`);
						that.videoElement.muted = true;
						return that.videoElement.play();
					});
					that.addDebugLog('步骤4成功：视频正常播放');

					// 步骤5：初始化扫码实例
					that.addDebugLog('步骤5：初始化ZXing扫码实例');
					that.codeReader = new BrowserMultiFormatReader();
					that.addDebugLog('步骤5成功：扫码实例初始化完成');

					// 步骤6：延迟1秒启动识别
					that.addDebugLog('步骤6：延迟1秒后启动识别');
					await new Promise(resolve => setTimeout(resolve, 1000));

					// 启动识别（10秒超时）
					const scanTimeout = setTimeout(() => {
						if (!that.hasRecognized) {
							that.addDebugLog('步骤6超时：10秒未识别到有效二维码');
							that.scanFailHandler('扫码超时，未识别到有效二维码');
						}
					}, 10000);

					await that.codeReader.decodeFromStream(
						that.mediaStream,
						that.videoElement,
						(result) => {
							// 扫码成功：直接执行兑换（无测试弹窗）
							if (!that.hasRecognized && result?.text?.trim()) {
								clearTimeout(scanTimeout);
								const dhcode = result.text.trim();
								that.hasRecognized = true;
								that.addDebugLog(`步骤6成功：识别到dhcode - ${dhcode}`);
								
								// 停止扫码 + 执行兑换
								that.stopScan(false); // 取消时不返回首页
								that.subconfirm(dhcode);
							}
						},
						(err) => {
							if (err && err.message && !err.message.includes('No barcode detected')) {
								that.addDebugLog(`步骤6识别警告：${err.message}`);
							}
						}
					);
					that.addDebugLog('步骤6成功：扫码识别已启动（10秒超时）');

				} catch (err) {
					that.isScanning = false;
					that.addDebugLog(`扫码流程失败：${err.message}`);
					that.scanFailHandler(err.message);
				}
			},

			// 优化：停止扫码（分离返回逻辑）
			stopScan(needGoBack = true) {
				this.addDebugLog('执行停止扫码，释放资源');
				if (this.isScanning) {
					if (this.codeReader) {
						try {
							this.codeReader.destroy?.();
							this.addDebugLog('扫码实例已停止');
						} catch (e) {
							this.addDebugLog(`停止扫码实例失败：${e.message}`);
						}
						this.codeReader = null;
					}

					if (this.mediaStream) {
						try {
							this.mediaStream.getTracks().forEach(track => track.stop());
						} catch (e) {
							this.addDebugLog(`停止媒体流失败：${e.message}`);
						}
						this.mediaStream = null;
					}

					if (this.videoElement && this.videoElement.parentNode) {
						try {
							this.videoElement.parentNode.removeChild(this.videoElement);
						} catch (e) {
							this.addDebugLog(`移除视频元素失败：${e.message}`);
						}
						this.videoElement = null;
					}

					this.isScanning = false;
					this.hasRecognized = false;
					
					// 仅在主动调用返回时执行
					if (needGoBack) {
						this.goBack();
					}
				}
			},
			// 核心优化：强制返回首页（无视弹窗）
			forceGoBack() {
				this.addDebugLog('用户强制点击返回首页');
				// 1. 关闭所有弹窗
				uni.hideLoading();
				// 2. 停止扫码（不自动返回，避免重复）
				this.stopScan(false);
				// 3. 强制跳转首页
				this.goBack();
			},

			// 优化扫码失败处理：拆分弹窗，避免阻塞
			scanFailHandler(errMsg) {
				this.stopScan(false); // 失败时不直接返回首页
				uni.showModal({
					title: '扫码失败',
					content: `${errMsg}`,
					confirmText: '手动输入',
					cancelText: '返回首页', // 直接给返回选项
					success: (res) => {
						if (res.confirm) {
							this.showManualInput();
						} else {
							// 点击取消直接返回首页
							this.forceGoBack();
						}
					}
				});
			},

			// 优化手动输入：增加返回选项
			showManualInput() {
				this.addDebugLog('唤起手动输入兑换码面板');
				uni.showModal({
					title: '手动输入兑换码',
					content: '',
					editable: true,
					placeholderText: '请输入兑换码',
					success: (res) => {
						if (res.confirm && res.content?.trim()) {
							const dhcode = res.content.trim();
							this.addDebugLog(`手动输入兑换码：${dhcode}`);
							this.subconfirm(dhcode);
						} else {
							// 输入取消直接返回首页
							this.forceGoBack();
						}
					}
				});
			},

			subconfirm(dhcode) {
				var that = this;
				var cardno = '';
				that.doExchange(dhcode, cardno);
			},

			doExchange(dhcode, cardno) {
				var that = this;
				this.addDebugLog(`开始兑换：dhcode=${dhcode}, cardno=${cardno}`);

				that.loading = true;
				uni.showLoading({
					title: '兑换中...',
					mask: true
				});

				app.post('ApiLipin/index', { dhcode: dhcode, cardno: cardno }, function(res) {
					that.loading = false;
					uni.hideLoading();

					that.addDebugLog(`兑换结果：status=${res.status}, msg=${res.msg}`);

					if (res.status == 0) {
						app.error(res.msg);
						// 兑换失败后给出选项：重新扫码/返回首页
						uni.showModal({
							title: '兑换失败',
							content: res.msg,
							confirmText: '重新扫码',
							cancelText: '返回首页',
							success: (res2) => {
								res2.confirm ? that.startScan() : that.forceGoBack();
							}
						});
						return;
					}
					if (res.status == 1) {
						app.alert(res.msg, function() {
							app.goto('/pages/my/usercenter');
						});
					}
					if (res.status == 2) {
						app.success(res.msg);
						setTimeout(function() {
							app.goto(`prodh?dhcode=${dhcode}&cardno=${cardno}`);
						}, 1000);
					}
					if (res.status == 3) {
						app.alert(res.msg, function() {
							app.goto('/pagesExt/coupon/mycoupon');
						});
					}
					if (res.status == 6) {
						app.alert(res.msg, function() {
							app.goto(res.url);
						});
					}
					typeof that.loaded === 'function' && that.loaded();
				});
			},

			loaded() {
				this.addDebugLog('兑换完成，执行loaded方法');
			},

			// 基础返回逻辑
			goBack() {
				this.addDebugLog('执行返回首页操作');
				const url = '/pages/index/index';
				// 强制跳转，无视页面栈
				app.goto(url)
			}
		}
	};
</script>

<style scoped>
	/* 样式保持不变 + 优化按钮点击区域 */
	.scan-h5-container {
		width: 100vw;
		height: 100vh;
		position: relative;
		background: #000;
	}

	.scan-preview {
		width: 100%;
		height: 100%;
		position: absolute;
		top: 0;
		left: 0;
		z-index: 1;
	}

	.scan-mask {
		width: 100%;
		height: 100%;
		position: absolute;
		top: 0;
		left: 0;
		z-index: 2;
		background: rgba(0, 0, 0, 0.6);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.scan-box {
		width: 60vw;
		height: 60vw;
		max-width: 300px;
		max-height: 300px;
		border: 2px solid #fff;
		position: relative;
		overflow: hidden;
	}

	.scan-line {
		width: 100%;
		height: 2px;
		background: #00ff00;
		position: absolute;
		top: 0;
		left: 0;
		animation: scanMove 2s linear infinite;
	}

	.scanning-tip {
		position: absolute;
		bottom: -30rpx;
		left: 50%;
		transform: translateX(-50%);
		color: #00ff00;
		font-size: 24rpx;
	}

	@keyframes scanMove {
		0% { top: 0; }
		100% { top: 100%; }
	}

	.scan-tip {
		color: #fff;
		font-size: 28rpx;
		margin-top: 40rpx;
	}

	/* 优化：增大点击区域，提高可点击性 */
	.return-home-btn {
		margin-top: 20rpx;
		padding: 15rpx 40rpx;
		background: rgba(255, 255, 255, 0.2);
		border-radius: 30rpx;
		/* 增加点击区域 */
		min-width: 200rpx;
		text-align: center;
	}
	.return-home-btn text {
		color: #fff;
		font-size: 26rpx;
	}

	/* 优化关闭按钮点击区域 */
	.scan-close {
		position: absolute;
		top: 40rpx;
		right: 40rpx;
		z-index: 9999; /* 提升层级，确保在弹窗上层 */
		width: 80rpx;
		height: 80rpx;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.scan-close image {
		width: 60rpx;
		height: 60rpx;
	}

	.debug-toggle {
		position: absolute;
		top: 40rpx;
		left: 40rpx;
		z-index: 999;
		background: rgba(0, 255, 0, 0.8);
		padding: 10rpx 20rpx;
		border-radius: 20rpx;
	}

	.debug-toggle text {
		color: #000;
		font-size: 24rpx;
		font-weight: bold;
	}

	.debug-panel {
		position: absolute;
		bottom: 0;
		left: 0;
		z-index: 998;
		width: 100%;
		height: 300rpx;
		background: rgba(0, 0, 0, 0.9);
		border-top: 1px solid #00ff00;
	}

	.debug-log {
		width: 100%;
		height: 100%;
		padding: 10rpx;
		box-sizing: border-box;
	}

	.log-item {
		display: block;
		color: #00ff00;
		font-size: 22rpx;
		line-height: 1.4;
		margin-bottom: 5rpx;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
</style>