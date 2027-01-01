import express from "express";
import { db } from "@/db/index";
import { task } from "@tasked/db/schema/public";
import * as schemas from "@tasked/schema/api/tasks-schema";
import { requireAuth } from "@/auth/require-auth";
import { and, eq, isNull } from "drizzle-orm";

// Authenticated Route
export const tasks = express.Router({ caseSensitive: true, strict: true });

tasks.use(requireAuth);  // Authentication Middlware

tasks.get('/inbox', async (req, res) => {
    const data = await db.select().from(task).where(and(
        eq(task.userId, req.user.id),
        isNull(task.projectId)
    ));
    res.json(data);
});

tasks.post("/new", async (req, res) => {
    const { title } = schemas.task.parse(req.body);
    const newTask = { title, userId: req.user.id };

    const result = await db.insert(task).values(newTask).returning();
    return res.status(200).json(result);
});