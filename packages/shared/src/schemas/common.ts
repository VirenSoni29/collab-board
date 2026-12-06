import { z } from "zod";

export const objectIdSchema = z.string().regex(/^[a-f0-9]{24}$/i, "Invalid ID");
export const isoDateSchema = z.iso.datetime();
export const hexColorSchema = z
   .string()
   .regex(/^#[0-9a-f]{6}$/i, "Invalid hex color");
