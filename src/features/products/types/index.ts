export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    images: string[];
    variants?: ProductVariant[];
}

export interface ProductVariant {
    id: string;
    name: string;
    additional_price: number;
    stock: number;
}

export interface ProductFilter {
    category?: string;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
}
