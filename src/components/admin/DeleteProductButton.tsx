'use client';

import { Trash2 } from 'lucide-react';
import { deleteProductAction } from '@/app/(admin)/dashboard/products/actions';

export default function DeleteProductButton({ id }: { id: string }) {
    return (
        <button
            onClick={async () => {
                if (confirm('Are you sure you want to delete this product?')) {
                    await deleteProductAction(id);
                }
            }}
            className="p-2 text-accent/70 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
            title="Delete"
        >
            <Trash2 className="w-4 h-4" />
        </button>
    );
}
