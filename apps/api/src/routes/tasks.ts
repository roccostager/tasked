import express from "express";
import { db } from "@/db/index";
import { task } from "@/db/schema/public";
import * as schemas from "@tasked/schema/api/tasksSchema";
import { auth } from "@/auth/auth";
import { fromNodeHeaders } from "better-auth/node";

const tasks = express.Router({ caseSensitive: true, strict: true });

tasks.get('/inbox', async (req, res) => {

    const session = await auth.api.getSession({
        headers: fromNodeHeaders(req.headers)
    });

    const data = await db.select().from(task).where({ id: session.user.id });
    res.json(data);
});

tasks.post("/new", async (req, res) => {
    const { title } = schemas.newTask.parse(req.body);
    const newTask = { title };

    const result = await db.insert(task).values(newTask).returning();
    return res.status(200).json(result);
});