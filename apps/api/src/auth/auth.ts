import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2";
import { db } from "@/db/index";
import * as schema from "@/db/auth-schema"

export const auth = betterAuth({
    basePath: "/auth",
    database: drizzleAdapter(db, {
        provider: "pg",
        schema,
    }),

    emailAndPassword: { enabled: true },
});