import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres';
import { authRelations } from "@/db/schema/auth";
import { publicRelations } from '@/db/schema/public';

export const db = drizzle(process.env.DATABASE_URL!, {
    relations: { ...authRelations, ...publicRelations }
});