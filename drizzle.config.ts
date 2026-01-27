import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

// Explicitly load .env so the CLI can see your DATABASE_URL
config({ path: ".env" });

export default defineConfig({
  schema: "./src/lib/db/schema/index.ts",
  out: "./drizzle",
  dialect: "postgresql", // <--- Add this line to fix the error
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});