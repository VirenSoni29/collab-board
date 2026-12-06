import { z } from "zod";
import { PRIORITIES } from "../constants";
import { isoDateSchema, objectIdSchema } from "./common";

export const checklistItemSchema = z.object({
   id: z.string().min(1),
   text: z.string().trim().min(1).max(200),
   isDone: z.boolean(),
});

export const createCardSchema = z.object({
   columnId: objectIdSchema,
   title: z.string().trim().min(1).max(200),
   description: z.string().max(10_000).default(""),
   priority: z.enum(PRIORITIES).default("MEDIUM"),
   labelIds: z.array(z.string()).default([]),
   assigneeIds: z.array(objectIdSchema).default([]),
   dueDate: isoDateSchema.nullable().default(null),
   checklist: z.array(checklistItemSchema).default([]),
   position: z.number().finite().optional(),
});

export const updateCardSchema = createCardSchema
   .omit({ columnId: true, position: true })
   .partial();

export const moveCardSchema = z.object({
   columnId: objectIdSchema,
   position: z.number().finite(),
});

export const cardSchema = z.object({
   id: objectIdSchema,
   boardId: objectIdSchema,
   columnId: objectIdSchema,
   issueKey: z.string(),
   title: z.string(),
   description: z.string(),
   position: z.number().finite(),
   priority: z.enum(PRIORITIES),
   assigneeIds: z.array(objectIdSchema),
   labelIds: z.array(z.string()),
   dueDate: isoDateSchema.nullable(),
   checklist: z.array(checklistItemSchema),
   createdBy: objectIdSchema,
});
