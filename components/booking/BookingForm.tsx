"use client";

import { useActionState } from "react";
import type { BookingFormContent } from "@/content/types";
import {
  bookingFields,
  parseBooking,
  type BookingField,
  type FormState,
} from "@/lib/schemas";
import { FormField } from "./FormField";
import { FormSubmit } from "./FormSubmit";
import { FormSuccess } from "./FormSuccess";
import { useFormValidation } from "./useFormValidation";

type BookingState = FormState<BookingField>;

type BookingFormProps = {
  content: BookingFormContent;
  /** Server action bound to the client slug (see Cta.tsx). */
  action: (state: BookingState, formData: FormData) => Promise<BookingState>;
};

const initialState: BookingState = { status: "idle" };

/** Talim Point: dates, divers, certification and email. */
export function BookingForm({ content, action }: BookingFormProps) {
  const [state, formAction, pending] = useActionState(action, initialState);
  const { errors, handleSubmit, handleChange, fieldProps } = useFormValidation({
    fields: bookingFields,
    parse: (formData) => parseBooking(formData, content.errors),
    idPrefix: "booking",
    serverErrors: state.status === "error" ? state.fieldErrors : {},
  });

  if (state.status === "success") {
    return (
      <FormSuccess
        title={content.successTitle}
        message={content.successMessage.replace("{email}", state.email)}
      />
    );
  }

  const formError = state.status === "error" ? state.formError : undefined;

  return (
    <form
      action={formAction}
      onSubmit={handleSubmit}
      onChange={handleChange}
      noValidate
      aria-labelledby="booking-title"
      className="flex flex-col gap-4"
    >
      <h3 id="booking-title" className="heading-6 text-glass-ink">
        {content.title}
      </h3>

      <div className="grid gap-4 md:grid-cols-2">
        <FormField
          id="booking-arrival"
          label={content.labels.arrival}
          error={errors.arrival}
        >
          <input
            id="booking-arrival"
            name="arrival"
            type="date"
            required
            {...fieldProps("arrival")}
          />
        </FormField>
        <FormField
          id="booking-departure"
          label={content.labels.departure}
          error={errors.departure}
        >
          <input
            id="booking-departure"
            name="departure"
            type="date"
            required
            {...fieldProps("departure")}
          />
        </FormField>
        <FormField
          id="booking-divers"
          label={content.labels.divers}
          error={errors.divers}
        >
          <select
            id="booking-divers"
            name="divers"
            defaultValue="2"
            {...fieldProps("divers")}
          >
            {content.diverOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </FormField>
        <FormField
          id="booking-certification"
          label={content.labels.certification}
          error={errors.certification}
        >
          <select
            id="booking-certification"
            name="certification"
            defaultValue="open-water"
            {...fieldProps("certification")}
          >
            {content.certificationOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField
        id="booking-email"
        label={content.labels.email}
        error={errors.email}
      >
        <input
          id="booking-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={content.emailPlaceholder}
          {...fieldProps("email")}
        />
      </FormField>

      <FormSubmit
        pending={pending}
        label={content.submitLabel}
        pendingLabel={content.submittingLabel}
        formError={formError}
      />
    </form>
  );
}
