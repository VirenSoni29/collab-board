import { z } from "zod";
import { isoDateSchema, objectIdSchema } from "./common";

export const createCommentSchema = z.object({
  content: z.string().trim().min(1).max(5000),
});

export const updateCommentSchema = createCommentSchema;

export const commentSchema = z.object({
  id: objectIdSchema,
  cardId: objectIdSchema,
  authorId: objectIdSchema,
  content: z.string(),
  createdAt: isoDateSchema,
  updatedAt: isoDateSchema,
});