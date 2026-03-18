import { db } from './index';
import { products } from './schema/product';

async function listProducts() {
    const allProducts = await db.select().from(products);
    console.log(JSON.stringify(allProducts, null, 2));
    process.exit(0);
}

listProducts();
