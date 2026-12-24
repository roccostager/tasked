import { z } from "zod";

export const emailSchema = z
    .string()
    .trim()
    .toLowerCase()
    .pipe(
        z
            .email("Please enter a valid email address")
            .max(254, "Email address is too long")
    );


// Sign-in: don't over-constrain complexity rules so existing users aren't blocked
export const loginSchema = z.object({
    email: emailSchema,
    password: z.string().min(1, "Password is required"),
});

// Sign-up: enforce length/character rules and optional confirmation
export const signupSchema = z
    .object({
        email: emailSchema,
        password: z
            .string()
            .min(8, "Password must be at least 8 characters")
            .max(128, "Password is too long")
            .regex(/[a-z]/, "Include at least one lowercase letter")
            .regex(/[A-Z]/, "Include at least one uppercase letter")
            .regex(/\d/, "Include at least one number"),
        confirmPassword: z.string().optional(),
    })
    .refine(
        (data) =>
            data.confirmPassword === undefined || data.password === data.confirmPassword,
        {
            message: "Passwords do not match",
            path: ["confirmPassword"],
        }
    );

export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;
