'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, ChevronLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { Category } from '@/db/schema';
import { upsertCategoryAction } from '@/app/(admin)/dashboard/categories/actions';

interface CategoryFormProps {
    initialData?: Category;
}

export default function CategoryForm({ initialData }: CategoryFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const formData = new FormData(e.currentTarget);
        const data = {
            id: initialData?.id,
            name: formData.get('name') as string,
            slug: formData.get('slug') as string,
            description: formData.get('description') as string,
        };

        const response = await upsertCategoryAction(data);

        if (response.error) {
            setError(response.error);
            setLoading(false);
        } else {
            router.push('/dashboard/categories');
            router.refresh();
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl mx-auto">
            <div className="flex items-center gap-4 mb-2">
                <Link
                    href="/dashboard/categories"
                    className="p-2 hover:bg-secondary/50 rounded-full transition-colors text-accent/60"
                >
                    <ChevronLeft className="w-5 h-5" />
                </Link>
                <h2 className="text-xl font-bold text-accent">
                    {initialData ? 'Edit Category' : 'New Category'}
                </h2>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-secondary/30 shadow-sm space-y-6">
                {error && (
                    <div className="p-4 bg-rose-50 text-rose-500 rounded-2xl text-sm font-medium border border-rose-100 italic">
                        {error}
                    </div>
                )}

                <div className="space-y-2">
                    <label className="text-sm font-bold text-accent px-1">Category Name</label>
                    <input
                        name="name"
                        type="text"
                        defaultValue={initialData?.name ?? ''}
                        placeholder="e.g. Aromatherapy Oil"
                        required
                        className="w-full bg-secondary/10 border border-secondary/20 px-4 py-3 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all text-accent"
                        onChange={(e) => {
                            // Semi-auto generate slug
                            const slugInput = (e.currentTarget.form?.elements.namedItem('slug') as HTMLInputElement);
                            if (slugInput && !initialData) {
                                slugInput.value = e.target.value.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
                            }
                        }}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-accent px-1">Slug</label>
                    <input
                        name="slug"
                        type="text"
                        defaultValue={initialData?.slug ?? ''}
                        placeholder="e.g. aromatherapy-oil"
                        required
                        className="w-full bg-secondary/10 border border-secondary/20 px-4 py-3 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all text-accent"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-accent px-1">Description</label>
                    <textarea
                        name="description"
                        defaultValue={initialData?.description ?? ''}
                        placeholder="Describe what kind of products are in this category..."
                        rows={4}
                        className="w-full bg-secondary/10 border border-secondary/20 px-4 py-3 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all text-accent resize-none"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-primary text-background px-6 py-4 rounded-2xl font-bold hover:bg-accent transition-all shadow-lg shadow-primary/20 disabled:opacity-50"
                >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                    <span>{initialData ? 'Update Category' : 'Save Category'}</span>
                </button>
            </div>
        </form>
    );
}
