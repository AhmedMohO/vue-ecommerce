<script setup>
import { onMounted, onUnmounted } from "vue";

onMounted(() => {
	console.log("AboutView Mounted");
});

onUnmounted(() => {
	console.log("AboutView Unmounted");
});
</script>

<template>
	<div class="max-w-4xl mx-auto py-12 px-4 shadow-sm">
		<div class="card bg-base-200 shadow-xl overflow-hidden">
			<div
				class="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b border-base-300 pb-6 gap-4">
				<div>
					<h1 class="text-4xl font-black text-primary mb-2">About Me</h1>
					<p class="text-xl font-bold opacity-80">Ahmed</p>
				</div>
				<div class="text-left md:text-right">
					<p class="badge badge-primary badge-lg mb-2">ITI Intake</p>
					<p class="text-lg font-medium">Course: Vue.js Lab 2</p>
				</div>
			</div>

			<section class="prose prose-lg max-w-none">
				<h2 class="text-2xl font-bold mb-4 flex items-center gap-2">
					<span class="w-2 h-8 bg-primary rounded-full"></span>
					Our Store: Ahmed Store
				</h2>
				<p class="text-base-content/80 leading-relaxed mb-6">
					Welcome to
					<span class="font-bold text-primary">Ahmed Store</span>, your ultimate
					destination for premium footwear that seamlessly blends unparalleled
					comfort with cutting-edge style. Founded with a passion for quality
					and a commitment to excellence, our store curates an exclusive
					collection of sneakers, running shoes, and casual boots designed to
					elevate your everyday look. Whether you're hitting the track or the
					streets, we ensure every step you take is supported by the best
					materials and modern design aesthetics.
				</p>
			</section>
		</div>
	</div>
</template>

<style scoped>
.prose h2 {
	margin-top: 0;
}
</style>
