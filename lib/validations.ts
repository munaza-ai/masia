import { z } from "zod";

export const searchCategorySchema = z.enum(["flights", "hotels", "cars", "bus", "activities"]);

export const searchQuerySchema = z.object({
  category: searchCategorySchema,
  destination: z.string().trim().min(1).max(100),
  origin: z.string().trim().max(100).optional(),
  checkIn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  checkOut: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  guests: z.coerce.number().int().min(1).max(16).optional(),
  sort: z.enum(["price", "rating", "duration"]).optional(),
});

export type SearchQuery = z.infer<typeof searchQuerySchema>;

export const providerIdSchema = z.enum([
  "travelpayouts",
  "booking",
  "skyscanner",
  "rentalcars",
  "viator",
]);

export const trackClickSchema = z.object({
  provider: providerIdSchema,
  category: searchCategorySchema,
  destinationSlug: z.string().trim().max(100).optional(),
  dealId: z.string().trim().max(100).optional(),
  hotelId: z.coerce.number().int().positive().optional(),
  price: z.coerce.number().nonnegative().max(1_000_000).optional(),
  currency: z.string().length(3).default("EUR"),
  origin: z.string().trim().max(100).optional(),
  checkIn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  checkOut: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  guests: z.coerce.number().int().min(1).max(16).optional(),
  sessionId: z.string().trim().min(1).max(120),
});

export type TrackClickInput = z.infer<typeof trackClickSchema>;

export const savedSearchSchema = z.object({
  category: searchCategorySchema,
  origin: z.string().trim().max(100).optional(),
  destination: z.string().trim().min(1).max(100),
  checkIn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  checkOut: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  guests: z.coerce.number().int().min(1).max(16).default(1),
});

export const reviewSchema = z.object({
  name: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(200).optional().or(z.literal("")),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().trim().min(10).max(1000),
  destinationSlug: z.string().trim().max(100).optional(),
});

export type ReviewInput = z.infer<typeof reviewSchema>;
