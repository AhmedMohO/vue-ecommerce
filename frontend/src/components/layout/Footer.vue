<template>
	<footer class="bg-base-200 text-base-content border-t border-base-300">
		<div class="footer sm:footer-horizontal p-10 container mx-auto">
			<aside>
				<div class="flex items-center gap-2 mb-4">
					<div
						class="bg-primary text-primary-content font-bold w-10 h-10 rounded-lg flex items-center justify-center text-xl">
						A
					</div>
					<span class="text-2xl font-bold tracking-tight">Ahmed</span>
				</div>
				<p class="max-w-xs opacity-70">
					Premium Shop designed for comfort and style. Elevate your everyday
					look with our curated collection.
				</p>
			</aside>
			<nav>
				<h6 class="footer-title opacity-100 font-bold text-primary">Shop</h6>
				<a class="link link-hover">Men's</a>
				<a class="link link-hover">Women's</a>
				<a class="link link-hover">New Arrivals</a>
				<a class="link link-hover">Sale</a>
			</nav>
			<nav>
				<h6 class="footer-title opacity-100 font-bold text-primary">Help</h6>
				<a class="link link-hover">Sizing Guide</a>
				<a class="link link-hover">Returns</a>
				<a class="link link-hover">Shipping</a>
				<a class="link link-hover">Contact</a>
			</nav>
		</div>
		<div
			class="footer footer-center p-4 bg-base-300 text-base-content border-t border-base-300">
			<aside>
				<p>© 2026 Ahmed. All rights reserved.</p>
			</aside>
		</div>
	</footer>
</template>

<script setup>
import { onMounted, onUnmounted } from "vue";

onMounted(() => {
	console.log("Footer Mounted");
});

onUnmounted(() => {
	console.log("Footer Unmounted");
});
</script>

<style scoped></style>
