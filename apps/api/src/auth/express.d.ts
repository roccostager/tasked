import type { auth } from "@/auth/auth";

type SessionPayload = NonNullable<
    Awaited<ReturnType<typeof auth.api.getSession>>
>;

declare global {
    namespace Express {
        interface Request {
            session?: SessionPayload["session"];
            user?: SessionPayload["user"];
        }
    }
}

export { };
