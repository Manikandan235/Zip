import { pgTable, text, timestamp, uuid, decimal, boolean, integer } from "drizzle-orm/pg-core";
import { categories } from "./category";

export const products = pgTable("products", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    description: text("description"),
    price: decimal("price", { precision: 10, scale: 2 }).notNull(),
    image: text("image"),
    categoryId: uuid("category_id").references(() => categories.id),
    featured: boolean("featured").default(false),
    stock: integer("stock").default(0),
    createdAt: timestamp("created_at").defaultNow(),
});

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
