import express from "express";
import { db } from "@/db/index";
import * as schemas from "@tasked/schema/api/tasksSchema";

const tasks = express.Router({ caseSensitive: true, strict: true });

tasks.get('/inbox', (req, res) => {
    // Get alls orphaned tasks (tasks w/ project = null)
});

tasks.post("/new", (req, res) => {

    const { title, description } = schemas.newTask.parse(req.body);

})