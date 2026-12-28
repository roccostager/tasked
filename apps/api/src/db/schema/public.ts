import { pgTable, uuid, text, varchar, pgEnum, unique, foreignKey } from "drizzle-orm/pg-core";
import { idUuidv7 } from "./columns.helper";
import { defineRelationsPart } from "drizzle-orm";
import { string } from "better-auth";
import { user } from "@/db/schema/auth";

export const organisation = pgTable("organisation", {
    ...idUuidv7,
    title: varchar({ length: 64 }).notNull(),
    description: text().notNull(),
});

export const project = pgTable("project", {
    ...idUuidv7,
    title: varchar({ length: 64 }).notNull(),
    description: text().notNull(),
    organisationId: uuid("organisation_id").notNull().references(() => organisation.id, { onDelete: "cascade" }),
});

export const statusEnum = pgEnum("status", ["complete", "incomplete"]);
export const task = pgTable(
    "task",
    {
        ...idUuidv7,
        title: text("title").notNull(),
        status: statusEnum().default("incomplete").notNull(),
        projectId: uuid("project_id").references(() => project.id, { onDelete: "cascade" }),
        parentId: uuid("parent_id"),
        userId: text("user_id").references(() => user.id, { onDelete: "cascade" }).notNull(),
    },
    (t) => [
        unique("task_id_project_id_unique").on(t.id, t.projectId),
        foreignKey({
            name: "task_parent_same_project_fk",
            columns: [t.parentId, t.projectId],
            foreignColumns: [t.id, t.projectId],
        })
            .onDelete("cascade")
            .onUpdate("cascade"),
    ]
);

export const publicRelations = defineRelationsPart(
    { organisation, project, task },
    (r) => ({
        organisation: {
            projects: r.many.project({
                from: r.organisation.id,
                to: r.project.organisationId,
            }),
        },
        project: {
            organisation: r.one.organisation({
                from: r.project.organisationId,
                to: r.organisation.id,
                optional: false,
            }),
            tasks: r.many.task({
                from: r.project.id,
                to: r.task.projectId,
            }),
        },
        task: {
            project: r.one.project({
                from: r.task.projectId,
                to: r.project.id,
                optional: false,
            }),
            parent: r.one.task({
                from: [r.task.parentId, r.task.projectId],
                to: [r.task.id, r.task.projectId],
            }),
            children: r.many.task({
                from: [r.task.id, r.task.projectId],
                to: [r.task.parentId, r.task.projectId],
            }),
        },
    })
);