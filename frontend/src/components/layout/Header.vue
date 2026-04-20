<script setup>
import { onMounted, onUnmounted } from "vue";
import { useCartStore } from "@/stores/cartStore";

//QS
const cartStore = useCartStore();

onMounted(() => {
	console.log("Header Mounted");
});

onUnmounted(() => {
	console.log("Header Unmounted");
});
</script>
<template>
	<header class="navbar bg-base-100 shadow-sm px-4 lg:px-12 sticky top-0 z-50">
		<div class="flex-1">
			<RouterLink to="/" class="btn btn-ghost text-xl font-bold gap-0">
				<span class="text-primary text-2xl">A</span>
				<span class="tracking-tight">hmed</span>
			</RouterLink>
		</div>

		<div class="flex-none hidden md:block">
			<nav class="menu menu-horizontal px-1 gap-2">
				<li><RouterLink to="/" class="rounded-lg">Home</RouterLink></li>
				<li><RouterLink to="/about" class="rounded-lg">About</RouterLink></li>
			</nav>
		</div>

		<div>
			<div class="dropdown dropdown-end">
				<RouterLink to="/cart" class="btn btn-ghost btn-circle">
					<div class="indicator">
						cart
						<span class="badge badge-sm badge-primary indicator-item">{{
							cartStore.totalItems
						}}</span>
					</div>
				</RouterLink>
			</div>
		</div>
	</header>
</template>

<style scoped></style>
