import { pgTable, text, varchar, pgEnum, uniqueIndex, foreignKey } from "drizzle-orm/pg-core";
import { idUuidv7 } from "./columns.helper";

export const project = pgTable("project", {
    ...idUuidv7,
    title: varchar({ length: 64 }).notNull(),
    description: text().notNull(),
});

export const statusEnum = pgEnum("status", ["complete", "incomplete"]);
export const task = pgTable(
    "task",
    {
        ...idUuidv7,
        title: text("title").notNull(),
        status: statusEnum().default("incomplete").notNull(),
        projectId: text("project_id").references(() => project.id, { onDelete: "cascade" }).notNull(),
        parentId: text("parent_id"),
    },
    (t) => [
        // Required: a foreign key can only target a unique set of columns
        uniqueIndex("task_id_project_id_unique").on(t.id, t.projectId),
        foreignKey({
            name: "task_parent_same_project_fk",
            columns: [t.parentId, t.projectId],
            foreignColumns: [t.id, t.projectId],
        })
            .onDelete("cascade")
            .onUpdate("cascade"),
    ]
);