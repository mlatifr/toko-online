"use client";

import Image from 'next/image';
import { Product } from '../types';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';

interface ProductCardProps {
    product: Product;
    onAddToCart?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
    return (
        <div className="group overflow-hidden rounded-xl border bg-white transition-all hover:shadow-md">
            <div className="relative aspect-square bg-gray-100">
                <Image
                    src={product.images[0] || '/placeholder.png'}
                    alt={product.name}
                    fill
                    className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                />
            </div>
            <div className="p-4">
                <h3 className="text-sm font-medium text-gray-900 group-hover:text-blue-600">
                    {product.name}
                </h3>
                <p className="mt-1 text-lg font-bold text-gray-900">
                    {formatCurrency(product.price)}
                </p>
                <div className="mt-4 flex gap-2">
                    <Button variant="outline" size="sm" className="w-full">
                        Details
                    </Button>
                    <Button
                        size="sm"
                        className="w-full"
                        onClick={() => onAddToCart?.(product)}
                    >
                        Add to Cart
                    </Button>
                </div>
            </div>
        </div>
    );
};
