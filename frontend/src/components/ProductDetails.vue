<script setup>
import { computed } from "vue";
import { useCartStore } from "@/stores/cartStore";

const props = defineProps({
	product: {
		type: Object,
		required: true,
	},
});

const cartStore = useCartStore();

const isAvailable = computed(() => props.product.stock > 0);

const priceWithDiscount = (price, discount) => {
	if (!discount) return price;
	return (price - (price * discount) / 100).toFixed(2);
};
</script>

<template>
	<div class="flex-1 flex flex-col gap-6">
		<div class="flex flex-wrap gap-2">
			<span
				v-for="tag in product.tags"
				:key="tag"
				class="badge badge-outline border-base-300 opacity-70 text-sm">
				{{ tag }}
			</span>
		</div>

		<div class="flex flex-col gap-2">
			<h1
				class="text-4xl lg:text-5xl font-black tracking-tight text-base-content">
				{{ product.name }}
			</h1>
		</div>

		<p class="text-lg text-base-content/80 leading-relaxed max-w-xl">
			{{ product.description }}
		</p>

		<div class="flex items-baseline gap-4 py-4 border-y border-base-200">
			<span class="text-4xl font-bold text-primary">
				${{ priceWithDiscount(product.price, product.discount) }}
			</span>
			<span v-if="product.discount > 0" class="text-xl line-through opacity-40">
				${{ product.price }}
			</span>
			<span v-if="product.discount > 0" class="badge badge-primary font-bold">
				SAVE {{ product.discount }}%
			</span>
		</div>

		<div class="flex items-center gap-3">
			<div
				:class="[
					'w-3 h-3 rounded-full',
					isAvailable ? 'bg-success' : 'bg-error',
				]"></div>
			<span class="text-sm font-semibold uppercase tracking-wider opacity-70">
				{{
					isAvailable ? `In Stock (${product.stock} available)` : "Out of Stock"
				}}
			</span>
		</div>

		<div class="flex flex-col sm:flex-row gap-4 mt-4">
			<button
				class="btn btn-primary btn-lg flex-1 shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all gap-3"
				:disabled="!isAvailable"
				@click="cartStore.addToCart(product)">
				{{ isAvailable ? "Add to Cart" : "Out of Stock" }}
			</button>
		</div>
	</div>
</template>

<style scoped></style>
