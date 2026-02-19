import { useQuery } from '@tanstack/react-query';
import { productApi } from '../api/product-api';
import { ProductFilter } from '../types';

export const useProducts = (filters?: ProductFilter) => {
    return useQuery({
        queryKey: ['products', filters],
        queryFn: () => productApi.getProducts(filters),
    });
};

export const useProduct = (id: string) => {
    return useQuery({
        queryKey: ['product', id],
        queryFn: () => productApi.getProduct(id),
        enabled: !!id,
    });
};
