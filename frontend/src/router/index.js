import { createRouter, createWebHistory } from 'vue-router'
import HomeView from "@/views/HomeView.vue";

const routes = [
    {
        path: "/",
        component: HomeView,
    },
    {
        path: "/about",
        component: () => import("@/views/AboutView.vue"),
    },
    {
        path: "/cart",
        component: () => import("@/views/CartView.vue"),
    },
    {
        path: "/product/:id",
        component: () => import("@/views/ProductDetailsView.vue"),
    },
]

export const router = createRouter({
    history: createWebHistory(),
    routes,
})