import { z } from "zod";
import { insertDailyLogSchema, dailyLogs } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
  unauthorized: z.object({
    message: z.string(),
  }),
};

export const api = {
  logs: {
    create: {
      method: "POST" as const,
      path: "/api/logs/analyze",
      input: insertDailyLogSchema,
      responses: {
        201: z.custom<typeof dailyLogs.$inferSelect>(),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized,
        500: errorSchemas.internal,
      },
    },
    list: {
      method: "GET" as const,
      path: "/api/logs/history",
      responses: {
        200: z.array(z.custom<typeof dailyLogs.$inferSelect>()),
        401: errorSchemas.unauthorized,
      },
    },
    getLatest: {
      method: "GET" as const,
      path: "/api/logs/latest",
      responses: {
        200: z.custom<typeof dailyLogs.$inferSelect>().optional(), // Can be empty
        401: errorSchemas.unauthorized,
      },
    },
  },
  auth: {
    me: {
      method: "GET" as const,
      path: "/api/user",
      responses: {
        200: z.object({ id: z.number(), username: z.string().nullable() }).nullable(),
      },
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type AnalyzeEnergyRequest = z.infer<typeof api.logs.create.input>;
export type AnalyzeEnergyResponse = z.infer<typeof api.logs.create.responses[201]>;
