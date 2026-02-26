import { z } from "zod";
import { profiles, images } from "./schema";

export const errorSchemas = {
  validation: z.object({ message: z.string(), field: z.string().optional() }),
  notFound: z.object({ message: z.string() }),
  unauthorized: z.object({ message: z.string() }),
  internal: z.object({ message: z.string() }),
};

export const api = {
  profile: {
    get: {
      method: "GET" as const,
      path: "/api/profile" as const,
      responses: {
        200: z.custom<typeof profiles.$inferSelect>(),
        404: errorSchemas.notFound,
        401: errorSchemas.unauthorized,
      },
    },
    update: {
      method: "PATCH" as const,
      path: "/api/profile" as const,
      input: z.object({
        brandColor: z.string().optional(),
        watermarkLogo: z.string().optional(),
        defaultStyle: z.string().optional(),
      }),
      responses: {
        200: z.custom<typeof profiles.$inferSelect>(),
        401: errorSchemas.unauthorized,
      },
    },
    upgrade: {
      method: "POST" as const,
      path: "/api/profile/upgrade" as const,
      responses: {
        200: z.custom<typeof profiles.$inferSelect>(),
        401: errorSchemas.unauthorized,
      }
    }
  },
  images: {
    list: {
      method: "GET" as const,
      path: "/api/images" as const,
      responses: {
        200: z.array(z.custom<typeof images.$inferSelect>()),
        401: errorSchemas.unauthorized,
      },
    },
    get: {
      method: "GET" as const,
      path: "/api/images/:id" as const,
      responses: {
        200: z.custom<typeof images.$inferSelect>(),
        404: errorSchemas.notFound,
        401: errorSchemas.unauthorized,
      },
    },
    create: {
      method: "POST" as const,
      path: "/api/images" as const,
      // We expect multipart form data with a 'file' and 'style'
      responses: {
        201: z.custom<typeof images.$inferSelect>(),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized,
        429: z.object({ message: z.string() }), // Rate limit
      },
    },
    delete: {
      method: "DELETE" as const,
      path: "/api/images/:id" as const,
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
        401: errorSchemas.unauthorized,
      },
    },
  },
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
