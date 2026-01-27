import ProductForm from '@/components/admin/ProductForm';
import { getCategories } from '@/lib/services/categories';
import { getProductById } from '@/lib/services/products';
import { notFound } from 'next/navigation';

interface EditProductPageProps {
    params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: EditProductPageProps) {
    const { id } = await params;

    const [categories, product] = await Promise.all([
        getCategories(),
        getProductById(id)
    ]);

    if (!product) {
        notFound();
    }

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-bold text-accent">Edit Product</h1>
                <p className="text-accent/50">Update the details for &quot;{product.name}&quot;.</p>
            </div>

            <ProductForm initialData={product} categories={categories} />
        </div>
    );
}
