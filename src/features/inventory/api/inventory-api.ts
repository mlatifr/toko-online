import api from '@/lib/axios';
import { ApiResponse, PaginatedResponse } from '@/types/api';
import { Product } from '../../products/types';

export const inventoryApi = {
    getInventory: async (): Promise<PaginatedResponse<Product>> => {
        const response = await api.get('/admin/inventory');
        return response.data;
    },

    updateStock: async (id: string, stock: number): Promise<ApiResponse<Product>> => {
        const response = await api.patch(`/admin/inventory/${id}/stock`, { stock });
        return response.data;
    },

    createProduct: async (data: Partial<Product>): Promise<ApiResponse<Product>> => {
        const response = await api.post('/admin/inventory', data);
        return response.data;
    },
};
