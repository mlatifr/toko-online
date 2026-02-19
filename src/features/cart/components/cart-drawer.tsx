import React from 'react';
import { useCartStore } from '../stores/cart-store';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';

export const CartDrawer: React.FC = () => {
    const { items, removeItem, updateQuantity, totalPrice } = useCartStore();

    if (items.length === 0) {
        return (
            <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                <div className="rounded-full bg-gray-100 p-4">
                    <ShoppingBag className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="mt-4 text-lg font-medium text-gray-900">Your cart is empty</h3>
                <p className="mt-2 text-sm text-gray-500">
                    Looks like you haven't added anything to your cart yet.
                </p>
            </div>
        );
    }

    return (
        <div className="flex h-full flex-col">
            <div className="flex-1 overflow-y-auto p-4">
                <ul className="divide-y divide-gray-200">
                    {items.map((item) => (
                        <li key={item.id} className="flex py-6">
                            <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                                {/* Product Image Placeholder */}
                                <div className="flex h-full w-full items-center justify-center bg-gray-50 text-gray-400">
                                    Img
                                </div>
                            </div>

                            <div className="ml-4 flex flex-1 flex-col">
                                <div>
                                    <div className="flex justify-between text-base font-medium text-gray-900">
                                        <h3>{item.name}</h3>
                                        <p className="ml-4">{formatCurrency(item.price * item.quantity)}</p>
                                    </div>
                                    <p className="mt-1 text-sm text-gray-500">{item.category}</p>
                                </div>
                                <div className="flex flex-1 items-end justify-between text-sm">
                                    <div className="flex items-center space-x-2">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="rounded-md border p-1 hover:bg-gray-100"
                                        >
                                            <Minus className="h-4 w-4" />
                                        </button>
                                        <span className="font-medium">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="rounded-md border p-1 hover:bg-gray-100"
                                        >
                                            <Plus className="h-4 w-4" />
                                        </button>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => removeItem(item.id)}
                                        className="font-medium text-red-600 hover:text-red-500"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="border-t border-gray-200 p-4">
                <div className="flex justify-between text-base font-bold text-gray-900">
                    <p>Total</p>
                    <p>{formatCurrency(totalPrice())}</p>
                </div>
                <p className="mt-0.5 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
                <div className="mt-6">
                    <Button className="w-full" size="lg">
                        Checkout
                    </Button>
                </div>
            </div>
        </div>
    );
};
