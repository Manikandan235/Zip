import CategoryForm from "@/components/admin/CategoryForm";
import { getCategoryById } from "@/services/categories";
import { notFound } from "next/navigation";

interface EditCategoryPageProps {
    params: Promise<{ id: string }>;
}

export default async function EditCategoryPage({ params }: EditCategoryPageProps) {
    const { id } = await params;
    const categoryRes = await getCategoryById(id);
    const category = categoryRes.data;

    if (!category) {
        notFound();
    }

    return (
        <div className="py-8">
            <CategoryForm initialData={category} />
        </div>
    );
}
