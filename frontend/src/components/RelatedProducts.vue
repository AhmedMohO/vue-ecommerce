<script setup>
import { onMounted, onUnmounted } from "vue";
import ProductCards from "./ProductCards.vue";
import { RouterLink } from "vue-router";

defineProps({
	products: {
		type: Array,
		required: true,
	},
	priceWithDiscount: Function,
});

onMounted(() => {
	console.log("RelatedProducts Mounted");
});

onUnmounted(() => {
	console.log("RelatedProducts Unmounted");
});
</script>

<template>
	<section class="py-16 border-t border-base-200">
		<div class="flex items-center justify-between mb-10">
			<h2 class="text-3xl font-black tracking-tight text-base-content">
				You Might Also Like
			</h2>
			<RouterLink
				to="/"
				class="link link-primary no-underline font-bold flex items-center gap-1 group">
				View all
				<span class="transition-transform group-hover:translate-x-1">→</span>
			</RouterLink>
		</div>

		<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
			<ProductCards
				v-for="product in products"
				:product="product"
				:priceWithDiscount="priceWithDiscount"
				:key="product.id" />
		</div>
	</section>
</template>

<style scoped></style>
