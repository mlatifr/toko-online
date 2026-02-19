import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { inventoryApi } from '../api/inventory-api';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { Edit2, Package, TrendingUp } from 'lucide-react';

export const InventoryTable: React.FC = () => {
    const queryClient = useQueryClient();
    const { data, isLoading } = useQuery({
        queryKey: ['admin', 'inventory'],
        queryFn: inventoryApi.getInventory,
    });

    const updateStockMutation = useMutation({
        mutationFn: ({ id, stock }: { id: string; stock: number }) =>
            inventoryApi.updateStock(id, stock),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin', 'inventory'] });
        },
    });

    if (isLoading) return <div>Loading inventory...</div>;

    return (
        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                            Product
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                            Category
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                            Price
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                            Stock
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white text-sm">
                    {data?.data.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50">
                            <td className="whitespace-nowrap px-6 py-4">
                                <div className="flex items-center">
                                    <div className="h-10 w-10 flex-shrink-0 bg-gray-100 rounded flex items-center justify-center">
                                        <Package className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <div className="ml-4 font-medium text-gray-900">{item.name}</div>
                                </div>
                            </td>
                            <td className="whitespace-nowrap px-6 py-4 text-gray-500">{item.category}</td>
                            <td className="whitespace-nowrap px-6 py-4 text-gray-900 font-medium">
                                {formatCurrency(item.price)}
                            </td>
                            <td className="whitespace-nowrap px-6 py-4">
                                <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${item.stock < 10 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                                    }`}>
                                    {item.stock} in stock
                                </span>
                            </td>
                            <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                                <Button variant="ghost" size="sm" className="mr-2">
                                    <Edit2 className="h-4 w-4 mr-1" /> Edit
                                </Button>
                                <Button variant="outline" size="sm">
                                    Details
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
