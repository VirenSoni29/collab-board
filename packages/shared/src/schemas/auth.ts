import { z } from "zod";
import { THEMES } from "../constants";
import { objectIdSchema } from "./common";

export const registerSchema = z.object({
   name: z.string().trim().min(1).max(50),
   email: z.email().toLowerCase(),
   password: z.string().min(8).max(72),
});

export const loginSchema = z.object({
   email: z.email().toLowerCase(),
   password: z.string().min(1),
});

export const updateProfileSchema = z.object({
   name: z.string().trim().min(1).max(50).optional(),
   avatarUrl: z.url().nullable().optional(),
   theme: z.enum(THEMES).optional(),
});

export const userSchema = z.object({
   id: objectIdSchema,
   name: z.string(),
   email: z.email(),
   avatarUrl: z.url().nullable(),
   avatarColor: z.string(),
   theme: z.enum(THEMES),
});

export const authResponseSchema = z.object({
   user: userSchema,
   accessToken: z.string(),
});
