import { defineStore } from 'pinia';
import { computed } from 'vue';
import { useLocalStorage } from '@/composables/useLocalStorage';
import { useProductStore } from '@/stores/productStore';

export const useCartStore = defineStore('cart', () => {
    const items = useLocalStorage('cart', []);

    const totalItems = computed(() =>
        items.value.reduce((sum, item) => sum + item.qty, 0)
    );

    const totalPrice = computed(() =>
        items.value.reduce((total, item) => {
            const discountPercentage = item.product.discount || 0;
            const discountPrice = item.product.price - (item.product.price * discountPercentage) / 100;
            return total + discountPrice * item.qty;
        }, 0)
    );

    const addToCart = (product) => {
        const existing = items.value.find((i) => i.product.id === product.id);
        if (existing) {
            existing.qty += 1;
        } else {
            items.value.push({ product, qty: 1 });
        }
        const productStore = useProductStore();
        productStore.decreaseStock(product.id);
    };

    const removeFromCart = (productId) => {
        items.value = items.value.filter((i) => i.product.id !== productId);
    };

    const clearCart = () => {
        items.value = [];
    };

    return {
        items,
        totalItems,
        totalPrice,
        addToCart,
        removeFromCart,
        clearCart
    };
});
