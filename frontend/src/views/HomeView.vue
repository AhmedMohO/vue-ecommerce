<script setup>
import { onMounted } from "vue";
import { useProductStore } from "@/stores/productStore";
import CarouselBanner from "@/components/CarouselBanner.vue";
import ProductCards from "@/components/ProductCards.vue";

const productStore = useProductStore();

const priceWithDiscount = (price, discount) => {
	if (!discount) return price;
	return (price - (price * discount) / 100).toFixed(2);
};

onMounted(() => {
	productStore.fetchProducts();
});
</script>

<template>
	<CarouselBanner />

	<section class="py-12">
		<div
			v-if="productStore.loading"
			class="flex justify-center items-center min-h-[400px]">
			<span class="loading loading-spinner loading-lg text-primary"></span>
		</div>

		<div
			v-else-if="productStore.error"
			class="alert alert-error shadow-lg max-w-2xl mx-auto">
			<div>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					class="stroke-current flex-shrink-0 h-6 w-6"
					fill="none"
					viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
				</svg>
				<span>Error: {{ productStore.error }}</span>
			</div>
		</div>

		<div v-else>
			<div class="flex items-center justify-between mb-10">
				<h2 class="text-3xl font-black tracking-tight text-base-content">
					All Products
				</h2>
			</div>

			<div
				class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
				<ProductCards
					v-for="product in productStore.products"
					:product="product"
					:priceWithDiscount="priceWithDiscount"
					:key="product.id" />
			</div>
		</div>
	</section>
</template>
