"use server";

import { findHomeSection, getClient } from "@/content/clients";
import {
  parseBooking,
  parseInquiry,
  type BookingField,
  type FormState,
  type InquiryField,
} from "@/lib/schemas";

/** The form in the client's home page CTA (standard or editorial), if there is one. */
function ctaForm(slug: string) {
  const site = getClient(slug);
  if (!site) return undefined;
  return (
    findHomeSection(site, "cta")?.content.form ??
    findHomeSection(site, "editorialCta")?.content.form
  );
}

/**
 * Demo mode: validates the request with the shared schema and reports success without sending anything.
 * Bound to the client slug in Cta.tsx and EditorialCta.tsx, so error messages come from that client's content.
 * TODO(integration): forward valid requests to the resort's booking inbox or system.
 */
export async function requestAvailability(
  slug: string,
  _previous: FormState<BookingField>,
  formData: FormData,
): Promise<FormState<BookingField>> {
  const form = ctaForm(slug);
  if (form?.kind !== "booking") return { status: "error", fieldErrors: {} };
  try {
    const result = parseBooking(formData, form.errors);
    if (!result.success)
      return { status: "error", fieldErrors: result.fieldErrors };
    return { status: "success", email: result.data.email };
  } catch {
    return { status: "error", fieldErrors: {}, formError: form.errors.server };
  }
}

/**
 * Demo mode, as above, for the inquiry form.
 * TODO(integration): send valid inquiries to the dive center's inbox (and WhatsApp, if they want it).
 */
export async function sendInquiry(
  slug: string,
  _previous: FormState<InquiryField>,
  formData: FormData,
): Promise<FormState<InquiryField>> {
  const form = ctaForm(slug);
  if (form?.kind !== "inquiry") return { status: "error", fieldErrors: {} };
  try {
    const result = parseInquiry(formData, form.errors);
    if (!result.success)
      return { status: "error", fieldErrors: result.fieldErrors };
    return {
      status: "success",
      email: result.data.email,
      name: result.data.name,
    };
  } catch {
    return { status: "error", fieldErrors: {}, formError: form.errors.server };
  }
}
