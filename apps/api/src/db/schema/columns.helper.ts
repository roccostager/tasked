import { sql } from "drizzle-orm";
import { uuid } from "drizzle-orm/pg-core";

export const idUuidv7 = {
    id: uuid("id").primaryKey().default(sql`uuidv7()`),
}