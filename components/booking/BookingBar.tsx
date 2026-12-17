"use client";

import { useActionState } from "react";
import type { BookingFormContent } from "@/content/types";
import {
  bookingFields,
  parseBooking,
  type BookingField,
  type FormState,
} from "@/lib/schemas";
import { Button } from "@/components/ui/Button";
import { BookingBarField, barControlClasses } from "./BookingBarField";
import { useFormValidation } from "./useFormValidation";

type BookingState = FormState<BookingField>;

type BookingBarProps = {
  content: BookingFormContent;
  /** Server action bound to the client slug (see EditorialCta.tsx). */
  action: (state: BookingState, formData: FormData) => Promise<BookingState>;
};

const initialState: BookingState = { status: "idle" };

/**
 * The booking form as one glass bar: fields in a row on wide screens, stacked on phones.
 * Errors are listed under the bar; a sent request replaces the bar with one sentence.
 */
export function BookingBar({ content, action }: BookingBarProps) {
  const [state, formAction, pending] = useActionState(action, initialState);
  const { errors, handleSubmit, handleChange, fieldProps } = useFormValidation({
    fields: bookingFields,
    parse: (formData) => parseBooking(formData, content.errors),
    idPrefix: "booking",
    serverErrors: state.status === "error" ? state.fieldErrors : {},
  });

  if (state.status === "success") {
    return (
      <p role="status" className="mx-auto max-w-160 body-lg text-media-ink">
        {content.successMessage.replace("{email}", state.email)}
      </p>
    );
  }

  const formError = state.status === "error" ? state.formError : undefined;
  const messages = bookingFields.flatMap((field) => {
    const message = errors[field];
    return message ? [{ field, message }] : [];
  });

  /** Shared props for a control, with the bar's borderless style. */
  const control = (field: BookingField) => ({
    id: `booking-${field}`,
    name: field,
    ...fieldProps(field),
    className: barControlClasses,
  });

  return (
    <form
      action={formAction}
      onSubmit={handleSubmit}
      onChange={handleChange}
      noValidate
      aria-label={content.title}
      className="mx-auto w-full max-w-260"
    >
      <div className="flex flex-col gap-0.5 rounded-lg border border-line-nav bg-glass-bar p-2 text-left backdrop-blur-lg xl:flex-row xl:items-center">
        <div className="grid flex-1 gap-0.5 md:grid-cols-2 xl:grid-cols-5">
          <BookingBarField
            id="booking-arrival"
            label={content.labels.arrival}
            hasError={Boolean(errors.arrival)}
          >
            <input type="date" required {...control("arrival")} />
          </BookingBarField>
          <BookingBarField
            id="booking-departure"
            label={content.labels.departure}
            hasError={Boolean(errors.departure)}
          >
            <input type="date" required {...control("departure")} />
          </BookingBarField>
          <BookingBarField
            id="booking-divers"
            label={content.labels.divers}
            hasError={Boolean(errors.divers)}
          >
            <select defaultValue="2" {...control("divers")}>
              {content.diverOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </BookingBarField>
          <BookingBarField
            id="booking-certification"
            label={content.labels.certification}
            hasError={Boolean(errors.certification)}
          >
            <select defaultValue="open-water" {...control("certification")}>
              {content.certificationOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </BookingBarField>
          <BookingBarField
            id="booking-email"
            label={content.labels.email}
            hasError={Boolean(errors.email)}
            className="md:col-span-2 xl:col-span-1"
          >
            <input
              type="email"
              autoComplete="email"
              required
              placeholder={content.emailPlaceholder}
              {...control("email")}
            />
          </BookingBarField>
        </div>
        {/* Inside the 8px padded bar the inner radius would be 0; DESIGN.md §5 keeps the button at 4px. */}
        <Button
          type="submit"
          variant="editorial"
          disabled={pending}
          aria-busy={pending}
          className="w-full xl:w-auto"
        >
          {pending ? content.submittingLabel : content.submitLabel}
        </Button>
      </div>

      {messages.length > 0 || formError ? (
        <div className="mt-4 flex flex-col gap-1 label text-media-ink">
          {messages.map(({ field, message }) => (
            <p key={field} id={`booking-${field}-error`}>
              {message}
            </p>
          ))}
          {formError ? <p role="alert">{formError}</p> : null}
        </div>
      ) : null}
    </form>
  );
}
