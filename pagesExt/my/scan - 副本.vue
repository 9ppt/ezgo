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

		<!-- 扫码框遮罩 + 识别中提示 -->
		<view class="scan-mask">
			<view class="scan-box">
				<view class="scan-line"></view>
				<!-- 识别中提示 -->
				<view v-if="isScanning" class="scanning-tip">识别中...</view>
			</view>
			<text class="scan-tip">请将二维码/条形码对准扫描框</text>
			<!-- 手动输入兜底 -->
			<view class="manual-input-btn" @tap="handleManualInput">
				<text>手动输入内容</text>
			</view>
		</view>

		<!-- 关闭按钮 -->
		<view class="scan-close" @tap="handleClose">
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
				hasRecognized: false // 标记是否已识别到有效内容（防止重复触发）
			};
		},
		onLoad() {
			this.isH5 = typeof window !== 'undefined' && /h5/i.test(uni.getSystemInfoSync().platform);
			this.addDebugLog('页面加载完成，H5环境：' + this.isH5);
		},
		onShow() {
			this.addDebugLog('页面显示，开始启动扫码');
			this.hasRecognized = false; // 重置识别状态
			this.startScan();
		},
		onUnload() {
			this.addDebugLog('页面卸载，停止扫码并释放资源');
			this.stopScan();
		},
		methods: {
			addDebugLog(log) {
				const time = new Date().toLocaleTimeString();
				this.debugLogs.push(`[${time}] ${log}`);
				console.log(`[扫码调试] ${log}`);
				if (this.debugLogs.length > 100) {
					this.debugLogs.shift();
				}
			},

			toggleDebug() {
				this.showDebug = !this.showDebug;
				this.addDebugLog(`调试面板${this.showDebug ? '显示' : '隐藏'}`);
			},

			/**
			 * 启动扫码（优化：延迟识别、有效内容判断）
			 */
			async startScan() {
				if (this.isScanning) {
					this.addDebugLog('扫码已在运行中，跳过启动');
					return;
				}
				this.isScanning = true;
				this.addDebugLog('开始执行扫码初始化流程');

				try {
					// 步骤1：等待DOM渲染
					this.addDebugLog('步骤1：等待DOM渲染完成');
					let previewEl = null;
					for (let i = 0; i < 3; i++) {
						await this.$nextTick();
						previewEl = document.getElementById('scanPreview');
						if (previewEl) break;
						this.addDebugLog(`步骤1：第${i+1}次尝试获取DOM，未找到`);
						await new Promise(resolve => setTimeout(resolve, 100));
					}
					if (!previewEl) throw new Error('步骤1失败：扫码容器DOM未找到');
					this.addDebugLog('步骤1成功：获取到扫码容器DOM');

					// 步骤2：检查API兼容性
					this.addDebugLog('步骤2：检查浏览器摄像头API兼容性');
					let getUserMedia = null;
					if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
						getUserMedia = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
						this.addDebugLog('步骤2：检测到新版getUserMedia API');
					} else if (navigator.webkitGetUserMedia) {
						getUserMedia = navigator.webkitGetUserMedia.bind(navigator);
						this.addDebugLog('步骤2：检测到webkit旧版getUserMedia API');
					} else if (navigator.mozGetUserMedia) {
						getUserMedia = navigator.mozGetUserMedia.bind(navigator);
						this.addDebugLog('步骤2：检测到moz旧版getUserMedia API');
					} else if (navigator.getUserMedia) {
						getUserMedia = navigator.getUserMedia.bind(navigator);
						this.addDebugLog('步骤2：检测到最早期getUserMedia API');
					}
					if (!getUserMedia) throw new Error('步骤2失败：浏览器不支持摄像头API');
					this.addDebugLog('步骤2成功：浏览器支持摄像头API');

					// 步骤3：请求摄像头权限
					this.addDebugLog('步骤3：请求摄像头权限');
					try {
						if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
							this.mediaStream = await getUserMedia({
								video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
							});
						} else {
							this.mediaStream = await new Promise((resolve, reject) => {
								getUserMedia({ video: true }, resolve, reject);
							});
						}
						this.addDebugLog('步骤3成功：获取到摄像头媒体流');
					} catch (permErr) {
						throw new Error(`步骤3失败：摄像头权限请求失败 - ${permErr.message}`);
					}

					// 步骤4：挂载并播放视频（增加加载状态检测）
					this.addDebugLog('步骤4：创建并挂载视频元素');
					this.videoElement = document.createElement('video');
					this.videoElement.style.width = '100%';
					this.videoElement.style.height = '100%';
					this.videoElement.autoplay = true;
					this.videoElement.muted = true;
					this.videoElement.playsInline = true;
					this.videoElement.srcObject = this.mediaStream;
					previewEl.appendChild(this.videoElement);

					// 等待视频流加载完成（至少1帧画面）
					await new Promise((resolve) => {
						this.videoElement.onloadeddata = () => {
							this.addDebugLog('步骤4：视频流加载完成，显示画面');
							resolve();
						};
						// 超时兜底（2秒）
						setTimeout(() => resolve(), 2000);
					});

					// 手动触发播放
					await this.videoElement.play().catch(err => {
						this.addDebugLog(`步骤4警告：视频自动播放失败，尝试静音播放 - ${err.message}`);
						this.videoElement.muted = true;
						return this.videoElement.play();
					});
					this.addDebugLog('步骤4成功：视频元素挂载并播放');

					// 步骤5：初始化扫码实例
					this.addDebugLog('步骤5：初始化ZXing扫码实例');
					this.codeReader = new BrowserMultiFormatReader();
					this.addDebugLog('步骤5成功：扫码实例初始化完成');

					// 步骤6：延迟1秒启动识别（给用户对准二维码的时间）
					this.addDebugLog('步骤6：延迟1秒后启动二维码识别（预留对准时间）');
					await new Promise(resolve => setTimeout(resolve, 1000));

					// 启动识别
					await this.codeReader.decodeFromStream(
						this.mediaStream,
						this.videoElement,
						(result) => {
							// 优化1：仅识别到非空内容且未触发过才执行
							if (!this.hasRecognized && result?.text?.trim()) {
								const scanResult = result.text.trim();
								this.hasRecognized = true; // 标记为已识别
								this.addDebugLog(`步骤6成功：识别到有效内容 - ${scanResult}`);
								
								// 停止扫码
								this.stopScan();
								
								// 弹出结果
								uni.showModal({
									title: '扫码成功【测试结果】',
									content: `您扫描到的内容是：\n\n${scanResult}`,
									showCancel: false,
									confirmText: '确认并返回',
									success: () => {
										uni.$emit('scanH5Success', { result: scanResult });
										this.goBack();
									}
								});
							} else if (!result?.text?.trim()) {
								this.addDebugLog('步骤6识别：内容为空，忽略');
							}
						},
						(err) => {
							// 优化2：仅打印严重错误
							if (err && err.message && !err.message.includes('No barcode detected')) {
								this.addDebugLog(`步骤6识别警告：${err.message}`);
							}
						}
					);
					this.addDebugLog('步骤6成功：扫码识别已启动');

				} catch (err) {
					this.isScanning = false;
					this.addDebugLog(`扫码流程失败：${err.message}`);
					this.handleScanError(err);
				}
			},

			stopScan() {
				this.addDebugLog('执行停止扫码，释放资源');
				if (this.isScanning) {
					if (this.codeReader) {
						try {
							if (this.codeReader.destroy) this.codeReader.destroy();
							else if (this.codeReader.stopContinuousDecode) this.codeReader.stopContinuousDecode();
							this.addDebugLog('扫码实例已停止');
						} catch (e) {
							this.addDebugLog(`停止扫码实例失败：${e.message}`);
						}
						this.codeReader = null;
					}

					if (this.mediaStream) {
						try {
							this.mediaStream.getTracks().forEach(track => track.stop());
							this.addDebugLog(`媒体流轨道已停止：${track.kind}`);
						} catch (e) {
							this.addDebugLog(`停止媒体流失败：${e.message}`);
						}
						this.mediaStream = null;
					}

					if (this.videoElement && this.videoElement.parentNode) {
						try {
							this.videoElement.parentNode.removeChild(this.videoElement);
							this.addDebugLog('视频元素已移除');
						} catch (e) {
							this.addDebugLog(`移除视频元素失败：${e.message}`);
						}
						this.videoElement = null;
					}

					this.isScanning = false;
					this.hasRecognized = false;
				}
			},

			handleScanError(err) {
				if (!err) err = new Error('未知错误');
				const errMsg = err.message || '扫码初始化失败：未知错误';

				let showInput = true;
				if (err.message.includes('Permission denied')) {
					errMsg = '摄像头权限被拒绝，请在系统设置中开启权限后重试';
				} else if (err.message.includes('Requested device not found')) {
					errMsg = '当前设备无可用摄像头，请手动输入内容';
				} else if (err.message.includes('DOM未找到')) {
					errMsg = '页面加载异常，扫码容器未找到';
				} else if (err.message.includes('API不支持')) {
					errMsg = '当前浏览器不支持摄像头调用，请更换浏览器重试';
				}

				uni.showModal({
					title: '扫码错误',
					content: errMsg + '\n\n调试日志：' + (this.debugLogs[this.debugLogs.length - 1] || '无'),
					showCancel: showInput,
					confirmText: showInput ? '手动输入' : '返回首页',
					cancelText: '取消',
					success: (res) => {
						if (res.confirm) {
							showInput ? this.handleManualInput() : this.goBack();
						}
					}
				});
			},

			handleManualInput() {
				this.addDebugLog('唤起手动输入面板');
				uni.showModal({
					title: '手动输入',
					content: '请输入二维码/条形码内容',
					editable: true,
					placeholderText: '请输入内容',
					success: (res) => {
						if (res.confirm && res.content?.trim()) {
							const inputResult = res.content.trim();
							this.addDebugLog(`手动输入内容：${inputResult}`);
							uni.showModal({
								title: '手动输入成功【测试结果】',
								content: `您输入的内容是：\n\n${inputResult}`,
								showCancel: false,
								confirmText: '确认并返回',
								success: () => {
									uni.$emit('scanH5Success', { result: inputResult });
									this.goBack();
								}
							});
						}
					}
				});
			},

			handleClose() {
				this.addDebugLog('用户点击关闭按钮');
				this.stopScan();
				this.goBack();
			},

			goBack() {
				this.addDebugLog('执行返回首页操作');
				const url = '/pages/index/index';
				app?.goto ? app.goto(url) : uni.redirectTo({ url });
			}
		}
	};
</script>

<style scoped>
	/* 原有样式 + 新增“识别中”提示样式 */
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

	/* 新增：识别中提示 */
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

	.manual-input-btn {
		margin-top: 60rpx;
		padding: 20rpx 40rpx;
		background: rgba(255, 255, 255, 0.2);
		border-radius: 40rpx;
	}

	.manual-input-btn text {
		color: #fff;
		font-size: 28rpx;
	}

	.scan-close {
		position: absolute;
		top: 40rpx;
		right: 40rpx;
		z-index: 3;
		width: 60rpx;
		height: 60rpx;
	}

	.scan-close image {
		width: 100%;
		height: 100%;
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