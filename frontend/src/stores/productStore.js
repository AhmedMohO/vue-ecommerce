import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useApi } from '@/composables/useApi';

export const useProductStore = defineStore('product', () => {
    const products = ref([]);
    const loading = ref(false);
    const error = ref(null);
    const { getAll, update } = useApi();

    const fetchProducts = async () => {
        loading.value = true;
        error.value = null;
        try {
            const data = await getAll('products');
            products.value = data;
        } catch (e) {
            error.value = e.message;
        } finally {
            loading.value = false;
        }
    };

    const decreaseStock = async (productId) => {
        const product = products.value.find((p) => p.id === productId);
        if (!product) return;
        if (product.stock <= 0) return;
        const updatedProduct = { ...product, stock: product.stock - 1 };
        try {
            await update('products', updatedProduct);
        } catch (e) {
            console.error('Failed to update stock:', e);
        }
    };

    const getProductById = (id) => {
        return products.value.find((p) => p.id == id);
    };

    return { products, loading, error, fetchProducts, decreaseStock, getProductById };
});
