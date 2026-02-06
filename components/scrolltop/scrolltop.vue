<template>
	<view>
		<view class="scrolltop" v-show="isshow" @tap="gotop">
			<image class="image" :src="pre_url+'/static/img/gotop.png'" />
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			isshow: {}
		},
		// 用 computed 替代 data 中的 pre_url
		computed: {
			pre_url() {
				return this.$store?.state?.pre_url || ''
			}
		},
		methods: {
			gotop: function() {
				uni.pageScrollTo({
					scrollTop: 0,
					duration: 100
				});
			}
		}
	}
</script>