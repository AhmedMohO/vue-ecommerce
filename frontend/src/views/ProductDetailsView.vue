<script setup>
import { computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { useProductStore } from "@/stores/productStore";
import Gallery from "@/components/Gallery.vue";
import ProductDetails from "@/components/ProductDetails.vue";
import RelatedProducts from "@/components/RelatedProducts.vue";

const route = useRoute();
const productStore = useProductStore();
const productId = computed(() => route.params.id);
const product = computed(() => productStore.getProductById(productId.value));

const relatedProducts = computed(() =>
	productStore.products.filter((p) => p.id != productId.value),
);

const priceWithDiscount = (price, discount) => {
	if (!discount) return price;
	return (price - (price * discount) / 100).toFixed(2);
};

onMounted(() => {
	// lecture: because user can visit the same product details again
	if (productStore.products.length === 0) {
		productStore.fetchProducts();
	}
});
</script>

<template>
	<div
		v-if="productStore.loading"
		class="flex justify-center items-center min-h-[400px]">
		<span class="loading loading-spinner loading-lg text-primary"></span>
	</div>

	<div v-else-if="productStore.error" class="alert alert-error">
		<span>Error: {{ productStore.error }}</span>
	</div>

	<div v-else-if="!product" class="alert alert-warning">
		<span>Product not found.</span>
	</div>

	<div v-else>
		<div class="flex flex-col md:flex-row gap-12 lg:gap-20">
			<Gallery
				:image="product.image"
				:name="product.name"
				:badge="product.badge"
				class="lg:w-1/2" />

			<ProductDetails :product="product" class="lg:w-1/2" />
		</div>

		<RelatedProducts
			v-if="relatedProducts.length > 0"
			:products="relatedProducts"
			:priceWithDiscount="priceWithDiscount"
			class="mt-12 lg:mt-24" />
	</div>
</template>
