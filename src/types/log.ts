// src/types/log.ts
import { z } from 'zod';

export const LogSchema = z.object({
  id: z.string().uuid(),
  timestamp: z.string().datetime(),
  type: z.enum(['error', 'warning', 'performance']),
  message: z.string().min(1),
  duration: z.number().nonnegative().optional(),
  browser: z.string(),
});

export type Log = z.infer<typeof LogSchema>;