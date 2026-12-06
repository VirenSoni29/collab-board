import { z } from "zod";
import { ROLES } from "../constants";
import { isoDateSchema, objectIdSchema } from "./common";

const assignableRoleSchema = z.enum(ROLES).exclude(["OWNER"]);

export const createWorkspaceSchema = z.object({
   name: z.string().trim().min(2).max(60),
   slug: z
      .string()
      .min(2)
      .max(40)
      .regex(
         /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
         "Lowercase letters, numbers and hyphens only",
      ),
});

export const workspaceMemberSchema = z.object({
   userId: objectIdSchema,
   role: z.enum(ROLES),
   joinedAt: isoDateSchema,
});

export const workspaceSchema = z.object({
   id: objectIdSchema,
   name: z.string(),
   slug: z.string(),
   ownerId: objectIdSchema,
   members: z.array(workspaceMemberSchema),
});

export const createInviteSchema = z.object({
   email: z.email().toLowerCase().optional(),
   role: assignableRoleSchema.default("MEMBER"),
});

export const updateMemberRoleSchema = z.object({
   role: assignableRoleSchema,
});

export const transferOwnershipSchema = z.object({
   newOwnerId: objectIdSchema,
});
