import { z } from "zod";
import { site } from "@/content/site";

export const diverCounts = ["1", "2", "3", "4", "5", "6", "7", "8"] as const;
export type DiverCount = (typeof diverCounts)[number];

export const certifications = [
  "none",
  "open-water",
  "advanced",
  "rescue",
  "pro",
] as const;
export type Certification = (typeof certifications)[number];

const errors = site.cta.form.errors;

/** Shared by the booking form (client) and the server action. */
export const bookingSchema = z
  .object({
    arrival: z.iso.date({ error: errors.arrival }),
    departure: z.iso.date({ error: errors.departure }),
    divers: z.enum(diverCounts, { error: errors.divers }),
    certification: z.enum(certifications, { error: errors.certification }),
    email: z.email({ error: errors.email }),
  })
  // ISO dates (yyyy-mm-dd) compare correctly as strings.
  .refine((data) => data.departure > data.arrival, {
    error: errors.departureOrder,
    path: ["departure"],
  });

export type BookingRequest = z.infer<typeof bookingSchema>;
export type BookingField = keyof BookingRequest;
export type BookingFieldErrors = Partial<Record<BookingField, string>>;

export type BookingState =
  | { status: "idle" }
  | { status: "error"; fieldErrors: BookingFieldErrors; formError?: string }
  | { status: "success"; email: string };

type ParseResult =
  | { success: true; data: BookingRequest }
  | { success: false; fieldErrors: BookingFieldErrors };

export function parseBooking(formData: FormData): ParseResult {
  const result = bookingSchema.safeParse({
    arrival: formData.get("arrival"),
    departure: formData.get("departure"),
    divers: formData.get("divers"),
    certification: formData.get("certification"),
    email: formData.get("email"),
  });

  if (result.success) return { success: true, data: result.data };

  const fieldErrors: BookingFieldErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (
      typeof field === "string" &&
      isBookingField(field) &&
      !fieldErrors[field]
    ) {
      fieldErrors[field] = issue.message;
    }
  }
  return { success: false, fieldErrors };
}

function isBookingField(value: string): value is BookingField {
  return ["arrival", "departure", "divers", "certification", "email"].includes(
    value,
  );
}
