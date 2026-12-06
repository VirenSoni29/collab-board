import { z } from "zod";
import { PRIORITIES } from "../constants";
import { isoDateSchema, objectIdSchema } from "./common";

const base = z.object({
   id: objectIdSchema,
   boardId: objectIdSchema,
   cardId: objectIdSchema,
   actorId: objectIdSchema,
   createdAt: isoDateSchema,
});

export const activityEventSchema = z.discriminatedUnion("type", [
   base.extend({
      type: z.literal("CARD_CREATED"),
      payload: z.object({ title: z.string(), columnId: objectIdSchema }),
   }),
   base.extend({
      type: z.literal("CARD_MOVED"),
      payload: z.object({
         fromColumnId: objectIdSchema,
         toColumnId: objectIdSchema,
      }),
   }),
   base.extend({
      type: z.literal("ASSIGNEE_CHANGED"),
      payload: z.object({
         added: z.array(objectIdSchema),
         removed: z.array(objectIdSchema),
      }),
   }),
   base.extend({
      type: z.literal("PRIORITY_UPDATED"),
      payload: z.object({ from: z.enum(PRIORITIES), to: z.enum(PRIORITIES) }),
   }),
   base.extend({
      type: z.literal("DUE_DATE_CHANGED"),
      payload: z.object({
         from: isoDateSchema.nullable(),
         to: isoDateSchema.nullable(),
      }),
   }),
]);
