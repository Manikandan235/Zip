import ProductForm from '@/components/admin/ProductForm';
import { getCategories } from '@/services/categories';

export default async function NewProductPage() {
    const { data: categories = [] } = await getCategories();

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-bold text-accent">Create New Product</h1>
                <p className="text-accent/80">Add a new item to your store&apos;s inventory.</p>
            </div>

            <ProductForm categories={categories} />
        </div>
    );
}

