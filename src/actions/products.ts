'use server'

import { getProducts, getProductById, createProduct } from "@/services/products";
import { NewProduct } from "@/db/schema";

export async function getAllProductsAction() {
    return await getProducts();
}

export async function getProductByIdAction(id: string) {
    return await getProductById(id);
}

export async function createProductAction(data: NewProduct) {
    return await createProduct(data);
}
