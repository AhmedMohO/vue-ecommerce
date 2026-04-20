<script setup>
import { useCartStore } from "@/stores/cartStore";

const props = defineProps({
	product: {
		type: Object,
		required: true,
	},
	priceWithDiscount: Function,
});

const cartStore = useCartStore();
</script>

<template>
	<div
		class="card bg-base-100 border border-base-200 shadow-sm transition-all duration-300 overflow-hidden rounded-2xl h-full flex flex-col">
		<div class="relative aspect-[4/3] overflow-hidden bg-base-200">
			<img
				:src="props.product.image"
				:alt="props.product.name"
				class="w-full h-full object-cover transition-transform duration-500" />
			<div class="absolute top-3 left-3 flex items-center gap-2">
				<div v-if="props.product.discount > 0">
					<span
						class="badge badge-primary font-bold shadow-lg shadow-primary/20"
						>-{{ props.product.discount }}%</span
					>
				</div>
				<div v-if="props.product.stock === 0">
					<span class="badge badge-error font-bold shadow-lg"
						>Out of Stock</span
					>
				</div>
			</div>
			<div class="absolute top-3 right-3" v-if="props.product.stock > 0">
				<span
					class="badge badge-ghost bg-base-100/80 backdrop-blur-sm font-semibold"
					>Stock: {{ props.product.stock }}</span
				>
			</div>
		</div>

		<div class="card-body p-6 flex flex-col flex-grow">
			<h3 class="card-title text-lg font-bold transition-colors">
				{{ props.product.name }}
			</h3>
			<div class="flex items-center gap-3 mt-1">
				<span class="text-xl font-bold text-base-content">
					${{ priceWithDiscount(props.product.price, props.product.discount) }}
				</span>
				<span
					v-if="props.product.discount > 0"
					class="text-sm line-through opacity-40">
					${{ props.product.price }}
				</span>
			</div>
			<div class="flex flex-wrap gap-2 mt-2">
				<span
					v-for="tag in props.product.tags"
					:key="tag"
					class="badge badge-outline border-base-300 opacity-70 text-xs">
					{{ tag }}
				</span>
			</div>

			<div class="card-actions justify-between items-center mt-auto pt-4">
				<RouterLink
					:to="`/product/${product.id}`"
					class="btn btn-sm btn-ghost px-2">
					Details
				</RouterLink>
				<button
					@click="cartStore.addToCart(props.product)"
					class="btn btn-sm btn-primary gap-2"
					:disabled="props.product.stock === 0">
					{{ props.product.stock === 0 ? "Out of Stock" : "Add to Cart" }}
				</button>
			</div>
		</div>
	</div>
</template>
