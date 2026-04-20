<script setup>
import { onMounted, onUnmounted } from "vue";
const props = defineProps({
	image: String,
	name: String,
	badge: String,
});

onMounted(() => {
	console.log("Gallery Mounted");
});

onUnmounted(() => {
	console.log("Gallery Unmounted");
});
</script>
<template>
	<div class="flex-1">
		<div class="relative">
			<span
				v-if="badge"
				:class="[
					'badge absolute top-4 left-4 z-10 font-bold px-3 py-3 border-none',
					badge === 'New'
						? 'bg-lime-400 text-lime-950'
						: 'bg-red-500 text-white',
				]">
				{{ badge }}
			</span>
			<div
				class="aspect-square overflow-hidden rounded-3xl bg-base-200 border border-base-300 shadow-sm transition-all duration-300">
				<img
					:src="image"
					:alt="name"
					class="w-full h-full object-cover transition-transform duration-700" />
			</div>
		</div>
	</div>
</template>

<style scoped></style>
