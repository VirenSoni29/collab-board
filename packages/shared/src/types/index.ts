import type { z } from "zod";
import type {
   registerSchema,
   loginSchema,
   updateProfileSchema,
   userSchema,
   authResponseSchema,
   createWorkspaceSchema,
   workspaceMemberSchema,
   workspaceSchema,
   createInviteSchema,
   updateMemberRoleSchema,
   transferOwnershipSchema,
   labelSchema,
   createBoardSchema,
   updateBoardSchema,
   boardSchema,
   columnSchema,
   createColumnSchema,
   updateColumnSchema,
   checklistItemSchema,
   createCardSchema,
   updateCardSchema,
   moveCardSchema,
   cardSchema,
   createCommentSchema,
   updateCommentSchema,
   commentSchema,
   activityEventSchema,
} from "../schemas";

// Auth
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type UserDTO = z.infer<typeof userSchema>;
export type AuthResponse = z.infer<typeof authResponseSchema>;

// Workspace
export type CreateWorkspaceInput = z.infer<typeof createWorkspaceSchema>;
export type WorkspaceMemberDTO = z.infer<typeof workspaceMemberSchema>;
export type WorkspaceDTO = z.infer<typeof workspaceSchema>;
export type CreateInviteInput = z.infer<typeof createInviteSchema>;
export type UpdateMemberRoleInput = z.infer<typeof updateMemberRoleSchema>;
export type TransferOwnershipInput = z.infer<typeof transferOwnershipSchema>;

// Board & columns
export type LabelDTO = z.infer<typeof labelSchema>;
export type CreateBoardInput = z.infer<typeof createBoardSchema>;
export type UpdateBoardInput = z.infer<typeof updateBoardSchema>;
export type BoardDTO = z.infer<typeof boardSchema>;
export type ColumnDTO = z.infer<typeof columnSchema>;
export type CreateColumnInput = z.infer<typeof createColumnSchema>;
export type UpdateColumnInput = z.infer<typeof updateColumnSchema>;

// Cards
export type ChecklistItem = z.infer<typeof checklistItemSchema>;
export type CreateCardInput = z.infer<typeof createCardSchema>;
export type UpdateCardInput = z.infer<typeof updateCardSchema>;
export type MoveCardInput = z.infer<typeof moveCardSchema>;
export type CardDTO = z.infer<typeof cardSchema>;

// Comments
export type CreateCommentInput = z.infer<typeof createCommentSchema>;
export type UpdateCommentInput = z.infer<typeof updateCommentSchema>;
export type CommentDTO = z.infer<typeof commentSchema>;

// Activity (discriminated union on `type`)
export type ActivityEvent = z.infer<typeof activityEventSchema>;
export type ActivityEventOf<T extends ActivityEvent["type"]> = Extract<
   ActivityEvent,
   { type: T }
>;

/** Use in exhaustive switches: default branch calls assertNever(event). */
export function assertNever(value: never): never {
   throw new Error(
      `Unhandled discriminated union member: ${JSON.stringify(value)}`,
   );
}

// API envelope
export interface ApiSuccess<T> {
   success: true;
   data: T;
}

export interface ApiFailure {
   success: false;
   error: {
      code: string;
      message: string;
      details?: Record<string, string[]>;
   };
}

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;
