import ProductForm from '@/components/admin/ProductForm';
import { getCategories } from '@/services/categories';
import { getProductById } from '@/services/products';
import { notFound } from 'next/navigation';

interface EditProductPageProps {
    params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: EditProductPageProps) {
    const { id } = await params;

    const [categoriesRes, productRes] = await Promise.all([
        getCategories(),
        getProductById(id)
    ]);

    const categories = categoriesRes.data || [];
    const product = productRes.data;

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
