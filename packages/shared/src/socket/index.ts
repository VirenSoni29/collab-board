import type {
   ActivityEvent,
   ApiResponse,
   CardDTO,
   ColumnDTO,
   CommentDTO,
   UserDTO,
} from "../types";

export interface PresenceUser {
   userId: string;
   name: string;
   avatarUrl: string | null;
   avatarColor: string;
}

export interface NotificationDTO {
   id: string;
   type: "ASSIGNED" | "MENTIONED";
   cardId: string;
   boardId: string;
   actorId: string;
   createdAt: string;
}

export interface ServerToClientEvents {
   "card:created": (card: CardDTO) => void;
   "card:updated": (card: CardDTO) => void;
   "card:moved": (payload: {
      cardId: string;
      columnId: string;
      position: number;
      actorId: string;
   }) => void;
   "card:deleted": (payload: { cardId: string }) => void;

   "column:created": (column: ColumnDTO) => void;
   "column:updated": (column: ColumnDTO) => void;
   "column:deleted": (payload: { columnId: string }) => void;

   "comment:created": (comment: CommentDTO) => void;
   "comment:updated": (comment: CommentDTO) => void;
   "comment:deleted": (payload: { commentId: string; cardId: string }) => void;

   "activity:created": (event: ActivityEvent) => void;
   "presence:update": (users: PresenceUser[]) => void;
   "notification:new": (notification: NotificationDTO) => void;
}

export interface ClientToServerEvents {
   "board:join": (
      boardId: string,
      ack: (res: ApiResponse<PresenceUser[]>) => void,
   ) => void;
   "board:leave": (boardId: string) => void;
}

export interface InterServerEvents {
   ping: () => void;
}

export interface SocketData {
   user: Pick<UserDTO, "id" | "name">;
}

export const boardRoom = (boardId: string) => `board:${boardId}` as const;
