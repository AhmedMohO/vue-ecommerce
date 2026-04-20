<script setup>
import { onMounted } from "vue";
import Header from "./components/layout/Header.vue";
import Footer from "./components/layout/Footer.vue";

onMounted(() => {
	console.log("App Mounted");
});
</script>

<template>
	<div
		data-theme="light"
		class="min-h-screen bg-base-100 text-base-content selection:bg-primary selection:text-primary-content">
		<Header />
		<main class="container mx-auto px-4 lg:px-12 py-8 lg:py-16">
			<RouterView />
		</main>

		<Footer />
	</div>
</template>

<style scoped></style>
