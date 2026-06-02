// src/services/mockApi.ts
import { LogSchema } from '../types/log';
import type { Log } from '../types/log';
import { z } from 'zod';

const MOCK_DATABASE: Log[] = [
  {
    id: "f81d4fae-7dec-11d0-a765-00a0c91e6bf6",
    timestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
    type: "error",
    message: "TypeError: Cannot read properties of undefined (reading 'map') at ProductList.tsx:24",
    browser: "Zen Browser"
  },
  {
    id: "6ec0bd7f-11c0-43da-975e-2a8ad9ebae0b",
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    type: "performance",
    message: "Slow Page Load: /checkout/payment-gateway",
    duration: 1840,
    browser: "Thorium"
  },
  {
    id: "c9a646d3-9c61-4cd9-bc11-65886d70398a",
    timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
    type: "warning",
    message: "Mixed Content: The page at /settings was loaded over HTTPS, but requested an insecure image.",
    browser: "Floorp"
  },
  {
    id: "d3b07384-d113-4956-a5db-ef0b489bb123",
    timestamp: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
    type: "error",
    message: "AuthTokenExpired: Failed to validate session token with identity provider.",
    browser: "Zen Browser"
  }
];

/**
 * Fetches all logs from the mock database with schema validation.
 */
export const fetchLogs = async (): Promise<Log[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const validatedData = z.array(LogSchema).parse(MOCK_DATABASE);
        resolve(validatedData);
      } catch (error) {
        reject(new Error("Data validation error: Invalid log array structure."));
      }
    }, 600);
  });
};

/**
 * Validates and prepends a new log entry into the mock database.
 */
export const createLog = async (newLog: Log): Promise<Log> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const validatedLog = LogSchema.parse(newLog);
        MOCK_DATABASE.unshift(validatedLog);
        resolve(validatedLog);
      } catch (error) {
        reject(new Error("Mutation error: Failed parsing simulated log entity."));
      }
    }, 300);
  });
};