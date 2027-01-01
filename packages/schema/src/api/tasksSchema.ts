import * as z from "zod";

export const task = z.object({
    title: z.string().trim().min(1).max(64),
    description: z.string().trim().optional(),
});
export type Task = z.infer<typeof task>;