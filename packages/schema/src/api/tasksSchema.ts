import * as z from "zod";

const newTask = z.object({
    title: z.string().trim().min(1).max(64),
    description: z.string().trim().optional(),
});

export { newTask };