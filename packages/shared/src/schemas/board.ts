import { z } from "zod";
import { hexColorSchema, objectIdSchema } from "./common";

export const labelSchema = z.object({
   id: z.string().min(1),
   name: z.string().trim().min(1).max(30),
   color: hexColorSchema,
});

export const createBoardSchema = z.object({
   title: z.string().trim().min(1).max(80),
   description: z.string().max(500).default(""),
   keyPrefix: z.string().regex(/^[A-Z]{2,5}$/, "2-5 uppercase letters"),
});

export const updateBoardSchema = z.object({
   title: z.string().trim().min(1).max(80).optional(),
   description: z.string().max(500).optional(),
   labels: z.array(labelSchema).optional(),
});

export const boardSchema = z.object({
   id: objectIdSchema,
   workspaceId: objectIdSchema,
   title: z.string(),
   description: z.string(),
   keyPrefix: z.string(),
   taskCounter: z.number().int().nonnegative(),
   labels: z.array(labelSchema),
});

export const columnSchema = z.object({
   id: objectIdSchema,
   boardId: objectIdSchema,
   title: z.string(),
   position: z.number().finite(),
   wipLimit: z.number().int().positive().nullable(),
});

export const createColumnSchema = z.object({
   title: z.string().trim().min(1).max(40),
   wipLimit: z.number().int().positive().nullable().default(null),
   position: z.number().finite().optional(),
});

export const updateColumnSchema = z.object({
   title: z.string().trim().min(1).max(40).optional(),
   wipLimit: z.number().int().positive().nullable().optional(),
   position: z.number().finite().optional(),
});
