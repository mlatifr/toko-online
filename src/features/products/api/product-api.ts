import api from '@/lib/axios';
import { ApiResponse, PaginatedResponse } from '@/types/api';
import { Product, ProductFilter } from '../types';

export const productApi = {
    getProducts: async (filters?: ProductFilter): Promise<PaginatedResponse<Product>> => {
        const response = await api.get('/products', { params: filters });
        return response.data;
    },

    getProduct: async (id: string): Promise<ApiResponse<Product>> => {
        const response = await api.get(`/products/${id}`);
        return response.data;
    },
};
