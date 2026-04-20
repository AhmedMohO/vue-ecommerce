<script setup>
import { computed, ref } from "vue";
import { useCartStore } from "@/stores/cartStore";
import { RouterLink } from "vue-router";

const cartStore = useCartStore();

const name = ref("");
const address = ref("");

const isFormValid = computed(() => {
	return name.value.length > 0 && address.value.length > 5;
});

const priceWithDiscount = (price, discount) => {
	if (!discount) return price;
	return (price - (price * discount) / 100).toFixed(2);
};
</script>

<template>
	<div class="max-w-6xl mx-auto py-8 px-4">
		<h1 @click="$e" class="text-4xl font-black mb-10 tracking-tight text-base-content">
			Shopping Cart
		</h1>

		<div
			v-if="cartStore.items.length === 0"
			class="text-center py-20 bg-base-200 rounded-3xl border border-dashed border-base-300">
			<div class="flex flex-col items-center gap-4">
				<h2 class="text-2xl font-bold opacity-60">Your cart is empty</h2>
				<RouterLink to="/" class="btn btn-primary btn-wide rounded-xl"
					>Start Shopping</RouterLink
				>
			</div>
		</div>
		<div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-10">
			<div class="lg:col-span-2 space-y-4">
				<div
					v-for="item in cartStore.items"
					:key="item.product.id"
					class="flex items-center gap-6 p-4 bg-base-100 border border-base-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
					<div
						class="w-24 h-24 rounded-xl overflow-hidden bg-base-200 flex-shrink-0">
						<img
							:src="item.product.image"
							:alt="item.product.name"
							class="w-full h-full object-cover" />
					</div>
					<div class="flex-grow">
						<h3 class="font-bold text-lg leading-tight">
							{{ item.product.name }}
						</h3>
						<p class="text-sm opacity-50 mt-1">
							Price: ${{ item.product.price }}
						</p>
						<div class="flex items-center gap-4 mt-3">
							<span class="badge badge-ghost font-semibold"
								>Quantity: {{ item.qty }}</span
							>
							<span class="badge badge-ghost font-semibold"
								>Discount: {{ item.product.discount }}%</span
							>
							<span class="text-primary font-bold"
								>Subtotal: ${{
									(
										priceWithDiscount(
											item.product.price,
											item.product.discount,
										) * item.qty
									).toFixed(2)
								}}</span
							>
						</div>
					</div>
					<button
						@click="cartStore.removeFromCart(item.product.id)"
						class="btn btn-circle btn-ghost text-error">
						delete
					</button>
				</div>

				<div
					class="flex justify-between items-center p-6 bg-base-200 rounded-2xl mt-8">
					<button
						@click="cartStore.clearCart"
						class="btn btn-outline btn-error btn-sm border-none bg-transparent hover:bg-error/10">
						Clear Cart
					</button>
					<div class="text-right">
						<p
							class="text-sm opacity-50 font-semibold uppercase tracking-wider">
							Total Items: {{ cartStore.totalItems }}
						</p>
						<p class="text-3xl font-black text-base-content mt-1">
							Total: ${{ cartStore.totalPrice.toFixed(2) }}
						</p>
					</div>
				</div>
			</div>

			<div class="lg:col-span-1">
				<div
					class="bg-base-100 border border-base-200 p-8 rounded-3xl shadow-sm top-28">
					<h2 class="text-2xl font-black mb-6 flex items-center gap-2">
						Checkout
					</h2>

					<form @submit.prevent="handleCheckout" class="space-y-6">
						<div class="form-control w-full">
							<label class="label">
								<span class="label-text font-bold">Full Name</span>
							</label>
							<input
								v-model="name"
								type="text"
								class="input input-bordered w-full rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
								required />
						</div>

						<div class="form-control w-full">
							<label class="label">
								<span class="label-text font-bold">Shipping Address</span>
							</label>
							<textarea
								v-model="address"
								class="textarea textarea-bordered h-24 w-full rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
								required></textarea>
						</div>

						<div>
							<p
								v-if="!isFormValid"
								class="text-xs text-center text-error mt-3 font-medium">
								please fill fields
							</p>
						</div>
					</form>
				</div>
			</div>
		</div>
	</div>
</template>
