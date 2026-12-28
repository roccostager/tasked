import { auth } from "@/auth/auth";
import { fromNodeHeaders } from "better-auth/node";
import type { NextFunction, Request, Response } from "express";

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
    const session = await auth.api.getSession({
        headers: fromNodeHeaders(req.headers)
    });
    if (!session) return res.status(401).json({ error: "Unauthorised" });

    req.session = session.session;
    req.user = session.user;

    next();
}