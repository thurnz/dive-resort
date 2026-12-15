import { z } from "zod";
import type { BookingFormContent, InquiryFormContent } from "@/content/types";

/*
 * Form schemas shared by the client (fast feedback) and the server actions.
 * Error messages are copy, so each schema is built from the client's form content.
 */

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

export const inquiryInterests = [
  "intro",
  "fun-diving",
  "course",
  "island-hopping",
  "general",
] as const;
export type InquiryInterest = (typeof inquiryInterests)[number];

export type FieldErrors<F extends string> = Partial<Record<F, string>>;

export type FormState<F extends string> =
  | { status: "idle" }
  | { status: "error"; fieldErrors: FieldErrors<F>; formError?: string }
  | { status: "success"; email: string; name?: string };

export type ParseResult<T, F extends string> =
  { success: true; data: T } | { success: false; fieldErrors: FieldErrors<F> };

/** First message per field, keyed by field name. */
function collectFieldErrors<F extends string>(
  issues: z.core.$ZodIssue[],
  fields: readonly F[],
): FieldErrors<F> {
  const fieldErrors: FieldErrors<F> = {};
  for (const issue of issues) {
    const field = fields.find((name) => name === issue.path[0]);
    if (field && !fieldErrors[field]) fieldErrors[field] = issue.message;
  }
  return fieldErrors;
}

function readFields<F extends string>(
  formData: FormData,
  fields: readonly F[],
) {
  return Object.fromEntries(fields.map((name) => [name, formData.get(name)]));
}

/* ----------------------------------------------- Booking (Talim Point) */

export const bookingFields = [
  "arrival",
  "departure",
  "divers",
  "certification",
  "email",
] as const;
export type BookingField = (typeof bookingFields)[number];

function bookingSchema(errors: BookingFormContent["errors"]) {
  return (
    z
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
      })
  );
}

export type BookingRequest = z.infer<ReturnType<typeof bookingSchema>>;

export function parseBooking(
  formData: FormData,
  errors: BookingFormContent["errors"],
): ParseResult<BookingRequest, BookingField> {
  const result = bookingSchema(errors).safeParse(
    readFields(formData, bookingFields),
  );
  if (result.success) return { success: true, data: result.data };
  return {
    success: false,
    fieldErrors: collectFieldErrors(result.error.issues, bookingFields),
  };
}

/* ---------------------------------------------- Inquiry (Passion Dive) */

export const inquiryFields = [
  "name",
  "email",
  "interest",
  "date",
  "party",
  "message",
] as const;
export type InquiryField = (typeof inquiryFields)[number];

/** Empty optional inputs arrive as "" (or null when absent); treat both as not given. */
const blankToUndefined = (value: unknown) =>
  value === "" || value === null ? undefined : value;

function inquirySchema(errors: InquiryFormContent["errors"]) {
  return z.object({
    name: z
      .string({ error: errors.name })
      .trim()
      .min(1, { error: errors.name })
      .max(100, { error: errors.name }),
    email: z.email({ error: errors.email }),
    interest: z.enum(inquiryInterests, { error: errors.interest }),
    date: z.preprocess(
      blankToUndefined,
      z.iso.date({ error: errors.date }).optional(),
    ),
    party: z.enum(diverCounts, { error: errors.party }),
    message: z.preprocess(
      blankToUndefined,
      z.string().trim().max(1000, { error: errors.message }).optional(),
    ),
  });
}

export type InquiryRequest = z.infer<ReturnType<typeof inquirySchema>>;

export function parseInquiry(
  formData: FormData,
  errors: InquiryFormContent["errors"],
): ParseResult<InquiryRequest, InquiryField> {
  const result = inquirySchema(errors).safeParse(
    readFields(formData, inquiryFields),
  );
  if (result.success) return { success: true, data: result.data };
  return {
    success: false,
    fieldErrors: collectFieldErrors(result.error.issues, inquiryFields),
  };
}
