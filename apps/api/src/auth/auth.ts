import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2";
import { db } from "@/db/index";
import * as schema from "@tasked/db/schema/auth";

export const auth = betterAuth({
    baseURL: process.env.BETTER_AUTH_URL as string,
    basePath: "/auth",
    database: drizzleAdapter(db, {
        provider: "pg",
        schema,
    }),
    trustedOrigins: [process.env.APP_URL as string],
    advanced: {
        ...(process.env.NODE_ENV === "production" && {
            crossSubDomainCookies: {
                enabled: true,
                domain: process.env.DOMAIN as string,
            }
        }),
    },

    emailAndPassword: { enabled: true },
});