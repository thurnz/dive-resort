"use server";

import { site } from "@/content/site";
import { parseBooking, type BookingState } from "@/lib/schemas";

/**
 * Demo mode: validates the request with the shared schema and reports success without sending anything.
 * TODO(integration): forward valid requests to the resort's booking inbox or system.
 */
export async function requestAvailability(
  _previous: BookingState,
  formData: FormData,
): Promise<BookingState> {
  try {
    const result = parseBooking(formData);
    if (!result.success)
      return { status: "error", fieldErrors: result.fieldErrors };
    return { status: "success", email: result.data.email };
  } catch {
    return {
      status: "error",
      fieldErrors: {},
      formError: site.cta.form.errors.server,
    };
  }
}
