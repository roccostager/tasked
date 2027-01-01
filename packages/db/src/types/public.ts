import { createSelectSchema } from "drizzle-orm/zod";
import { organisation, project, task } from "@tasked/db/schema/public";

export type Organisation = typeof organisation.$inferSelect;

export type Project = typeof project.$inferSelect;

export const newTaskSchema = createSelectSchema(task);
export type NewTask = typeof task.$inferInsert;
export type Task = typeof task.$inferSelect;