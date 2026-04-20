import { ref } from 'vue';

export function useApi(baseUrl = 'http://localhost:3000') {
    const data = ref(null);
    const error = ref(null);
    const loading = ref(false);

    const toJson = async (response) => {
        if (!response.ok) {
            throw new Error(`error ${response.status}`);
        }
        return response.json();
    };

    const getAll = async (resource) => {
        loading.value = true;
        error.value = null;
        try {
            const resp = await fetch(`${baseUrl}/${resource}`);
            data.value = await toJson(resp);
            return data.value;
        } catch (e) {
            error.value = e.message;
            throw e;
        } finally {
            loading.value = false;
        }
    };

    const getOne = async (resource, id) => {
        loading.value = true;
        error.value = null;
        try {
            const resp = await fetch(`${baseUrl}/${resource}/${id}`);
            data.value = await toJson(resp);
            return data.value;
        } catch (e) {
            error.value = e.message;
            throw e;
        } finally {
            loading.value = false;
        }
    };

    const update = async (resource, object) => {
        loading.value = true;
        error.value = null;
        try {
            const resp = await fetch(`${baseUrl}/${resource}/${object.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(object),
            });
            const updated = await toJson(resp);
            return updated;
        } catch (e) {
            error.value = e.message;
            throw e;
        } finally {
            loading.value = false;
        }
    };

    return { data, error, loading, getAll, getOne, update };
}
