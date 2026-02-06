<template>
	<view></view>
</template>

<script>
	var app = getApp();
	export default {
		name: 'PayVoice',
		methods: {
			/**
			 * 播放收款语音
			 * @param {String} text 播报文案（如：微信收款100元）
			 * @param {String} lang 语言（zh/en/my）
			 */
			playPayVoice(text, lang = 'zh') { // 去掉async（因为app.get是回调）
				// 1. 先获取平台（避免提前打印）
				const platform = process.env.UNI_PLATFORM;
				console.log("plat:" + platform);
				console.log("text:" + text);
				console.log("lang:" + lang);
				// 2. 调用接口（注意：app.get是回调风格，不能用await）
				app.get('ApiMy/run', {text, lang}, (res) => {
					// 修复：后端返回的是res.data.voice_url（看之前的PHP接口返回格式）
					const voiceUrl = res.voiceUrl; 
					if (!voiceUrl) {
						console.error('音频URL为空:', res);
						uni.showToast({title: '音频链接获取失败', icon: 'none'});
						return;
					}
					console.log('H5播放语音:', voiceUrl);

					// 3. 跨端播放（修复this指向：用箭头函数或保存this）
					if (platform === 'h5') {
						this.playH5Voice(voiceUrl); // 现在this是组件实例
					} else if (platform === 'app-plus') {
						this.playAppVoice(voiceUrl);
					}
				}, (err) => { // 补充错误回调
					console.error('语音接口请求失败：', err);
					uni.showToast({title: '语音播放失败', icon: 'none'});
					this.showNoticeText(text);
				});
			},

			// H5端播放（解决自动播放限制）
			playH5Voice(voiceUrl) {
				if (document.hidden) {
					uni.showToast({title: '请先点击页面再播放语音', icon: 'none'});
					return;
				}

				const audio = new Audio(voiceUrl);
				audio.volume = 1;
				audio.muted = true;
				audio.play().then(() => {
					audio.muted = false;
				}).catch(() => {
					uni.showModal({
						title: '提示',
						content: '语音无法自动播放，是否手动播放？',
						success: (res) => {
							if (res.confirm) audio.play();
						}
					});
				});
			},

			// APP端播放（原生API）
			playAppVoice(voiceUrl) {
				const audioContext = uni.createInnerAudioContext();
				audioContext.src = voiceUrl;
				audioContext.volume = 1;
				audioContext.play();

				audioContext.onEnded(() => audioContext.destroy());
				audioContext.onError((err) => {
					console.error('APP音频播放错误：', err);
					audioContext.destroy();
				});
			},

			// 降级方案：文字提示
			showNoticeText(text) {
				uni.showToast({title: text, icon: 'none', duration: 2000});
			}
		}
	};
</script>