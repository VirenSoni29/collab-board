export const ROLES = ["OWNER", "ADMIN", "MEMBER", "VIEWER"] as const;
export type Role = (typeof ROLES)[number];

export const PRIORITIES = ["LOW", "MEDIUM", "HIGH", "URGENT"] as const;
export type Priority = (typeof PRIORITIES)[number];

export const THEMES = ["light", "dark"] as const;
export type Theme = (typeof THEMES)[number];

export const ACTIVITY_TYPES = [
   "CARD_CREATED",
   "CARD_MOVED",
   "ASSIGNEE_CHANGED",
   "PRIORITY_UPDATED",
   "DUE_DATE_CHANGED",
] as const;
export type ActivityType = (typeof ACTIVITY_TYPES)[number];

/** Permission -> roles allowed. Single source of truth for client UI and server middleware. */
export const PERMISSIONS = {
   "workspace:delete": ["OWNER"],
   "workspace:transfer": ["OWNER"],
   "member:invite": ["OWNER", "ADMIN"],
   "member:remove": ["OWNER", "ADMIN"],
   "member:updateRole": ["OWNER", "ADMIN"],
   "board:create": ["OWNER", "ADMIN"],
   "board:delete": ["OWNER", "ADMIN"],
   "board:read": ["OWNER", "ADMIN", "MEMBER", "VIEWER"],
   "column:manage": ["OWNER", "ADMIN", "MEMBER"],
   "card:create": ["OWNER", "ADMIN", "MEMBER"],
   "card:update": ["OWNER", "ADMIN", "MEMBER"],
   "card:move": ["OWNER", "ADMIN", "MEMBER"],
   "card:delete": ["OWNER", "ADMIN", "MEMBER"],
   "comment:create": ["OWNER", "ADMIN", "MEMBER"],
} as const satisfies Record<string, readonly Role[]>;

export type Permission = keyof typeof PERMISSIONS;

export function hasPermission(role: Role, permission: Permission): boolean {
   return (PERMISSIONS[permission] as readonly Role[]).includes(role);
}
