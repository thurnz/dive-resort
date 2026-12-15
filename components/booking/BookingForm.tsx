"use client";

import { useActionState } from "react";
import { requestAvailability } from "@/app/actions";
import type { BookingFormContent } from "@/content/types";
import { Button } from "@/components/ui/Button";
import type { BookingState } from "@/lib/schemas";
import { FormField } from "./FormField";
import { useBookingValidation } from "./useBookingValidation";

type BookingFormProps = {
  content: BookingFormContent;
};

const initialState: BookingState = { status: "idle" };

export function BookingForm({ content }: BookingFormProps) {
  const [state, formAction, pending] = useActionState(
    requestAvailability,
    initialState,
  );
  const { errors, handleSubmit, handleChange, fieldProps } =
    useBookingValidation(state.status === "error" ? state.fieldErrors : {});

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col gap-2">
        <h3 className="heading-6 text-foam">{content.successTitle}</h3>
        <p className="body text-mist">
          {content.successMessage.replace("{email}", state.email)}
        </p>
      </div>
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
      <h3 id="booking-title" className="heading-6 text-foam">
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

      {formError ? (
        <p role="alert" className="body-sm text-foam">
          {formError}
        </p>
      ) : null}

      <Button
        type="submit"
        disabled={pending}
        aria-busy={pending}
        className="w-full"
      >
        {pending ? content.submittingLabel : content.submitLabel}
      </Button>
    </form>
  );
}
