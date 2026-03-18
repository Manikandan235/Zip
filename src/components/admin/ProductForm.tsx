'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, ChevronRight, Save, X, Loader2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Product, Category } from '@/db/schema';

interface ProductFormProps {
    initialData?: Product;
    categories: Category[];
}

export default function ProductForm({ initialData, categories }: ProductFormProps) {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [loading, setLoading] = useState(false);
    const [imagePreview, setImagePreview] = useState(initialData?.image || null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const [error, setError] = useState<string | null>(null);
    const { upsertProductAction, uploadImageAction } = (require('@/app/(admin)/dashboard/products/actions') as typeof import('@/app/(admin)/dashboard/products/actions'));

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const formData = new FormData(e.currentTarget);
        
        let imageUrl = imagePreview || '';
        
        if (selectedFile) {
            const formDataImage = new FormData();
            formDataImage.append('file', selectedFile);
            
            const uploadResult = await uploadImageAction(formDataImage);
            
            if (uploadResult?.error) {
                setError(uploadResult.error);
                setLoading(false);
                return;
            }
            
            if (uploadResult?.path) {
                imageUrl = uploadResult.path;
            }
        }

        const data = {
            id: initialData?.id,
            name: formData.get('name') as string,
            description: formData.get('description') as string,
            price: formData.get('price') as string,
            image: imageUrl,
            categoryId: (formData.get('categoryId') as string) || null,
            featured: formData.get('featured') === 'on',
            stock: parseInt(formData.get('stock') as string, 10) || 0,
        };

        const response = await upsertProductAction(data);

        if (response.error) {
            setError(response.error);
            setLoading(false);
        } else {
            router.push('/dashboard/products');
            router.refresh();
        }
    }


    return (
        <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-2 text-sm text-accent/50 mb-4">
                <Link href="/admin/products" className="hover:text-primary">Products</Link>
                <ChevronRight className="w-4 h-4" />
                <span className="text-accent font-medium">{initialData ? 'Edit Product' : 'New Product'}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Info */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-8 rounded-3xl border border-secondary/30 shadow-sm space-y-6">
                        <h2 className="text-xl font-bold text-accent">General Information</h2>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-accent px-1">Product Name</label>
                            <input
                                name="name"
                                type="text"
                                defaultValue={initialData?.name ?? undefined}
                                placeholder="e.g. Premium Silk Scarf"
                                required
                                className="w-full bg-secondary/10 border border-secondary/20 px-4 py-3 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all text-accent"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-accent px-1">Description</label>
                            <textarea
                                name="description"
                                defaultValue={initialData?.description ?? undefined}
                                placeholder="Write a compelling description for your product..."
                                rows={6}
                                className="w-full bg-secondary/10 border border-secondary/20 px-4 py-3 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all text-accent resize-none"
                            />
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-secondary/30 shadow-sm space-y-6">
                        <h2 className="text-xl font-bold text-accent">Pricing & Stock</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-accent px-1">Price ($)</label>
                                <input
                                    name="price"
                                    type="number"
                                    step="0.01"
                                    defaultValue={initialData?.price ?? undefined}
                                    placeholder="0.00"
                                    required
                                    className="w-full bg-secondary/10 border border-secondary/20 px-4 py-3 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all text-accent"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-accent px-1">Inventory (Stock)</label>
                                <input
                                    name="stock"
                                    type="number"
                                    defaultValue={initialData?.stock ?? 0}
                                    placeholder="0"
                                    required
                                    className="w-full bg-secondary/10 border border-secondary/20 px-4 py-3 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all text-accent"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-6">
                    <div className="bg-white p-8 rounded-3xl border border-secondary/30 shadow-sm space-y-6">
                        <h2 className="text-xl font-bold text-accent">Media</h2>

                        {error && (
                            <div className="bg-rose-50 text-rose-500 p-4 rounded-2xl text-sm font-medium border border-rose-100 italic">
                                {error}
                            </div>
                        )}

                        <div className="space-y-4">
                            <div
                                onClick={() => fileInputRef.current?.click()}
                                className="relative aspect-square rounded-2xl bg-secondary/10 border-2 border-dashed border-secondary/30 flex flex-col items-center justify-center overflow-hidden hover:bg-secondary/20 transition-all cursor-pointer group"
                            >
                                {imagePreview ? (
                                    <>
                                        <Image src={imagePreview} alt="Preview" fill className="object-cover" />
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setImagePreview(null);
                                                setSelectedFile(null);
                                                if (fileInputRef.current) fileInputRef.current.value = '';
                                            }}
                                            className="absolute top-2 right-2 p-1.5 bg-background text-accent rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </>
                                ) : (
                                    <div className="flex flex-col items-center gap-2 text-accent/40">
                                        <Upload className="w-8 h-8" />
                                        <span className="text-xs font-medium">Click to upload image</span>
                                    </div>
                                )}
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                                <input
                                    name="image"
                                    type="hidden"
                                    value={imagePreview || ''}
                                />
                            </div>
                        </div>
                    </div>


                    <div className="bg-white p-8 rounded-3xl border border-secondary/30 shadow-sm space-y-6">
                        <h2 className="text-xl font-bold text-accent">Organization</h2>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-accent px-1">Category</label>
                                <select
                                    name="categoryId"
                                    defaultValue={initialData?.categoryId ?? undefined}
                                    className="w-full bg-secondary/10 border border-secondary/20 px-4 py-3 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all text-accent"
                                >
                                    <option value="">Select Category</option>
                                    {categories.map((cat) => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>
                            <label className="flex items-center gap-3 p-4 bg-secondary/10 rounded-2xl cursor-pointer hover:bg-secondary/20 transition-all">
                                <input
                                    name="featured"
                                    type="checkbox"
                                    defaultChecked={initialData?.featured ?? false}
                                    className="w-5 h-5 rounded-lg border-secondary/30 text-primary focus:ring-primary/20"
                                />
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-accent">Featured Product</span>
                                    <span className="text-xs text-accent/50">Show on homepage</span>
                                </div>
                            </label>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 flex items-center justify-center gap-2 bg-primary text-background px-6 py-4 rounded-2xl font-bold hover:bg-accent transition-all shadow-lg shadow-primary/20 disabled:opacity-50"
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                            <span>{initialData ? 'Update Product' : 'Save Product'}</span>
                        </button>
                    </div>
                </div>
            </div>
        </form>
    );
}

