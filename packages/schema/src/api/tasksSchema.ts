import * as z from "zod";

export const newTask = z.object({
    title: z.string().trim().min(1).max(64),
    description: z.string().trim().optional(),
});
export type NewTask = z.infer<typeof newTask>;