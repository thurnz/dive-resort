"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  parseBooking,
  type BookingField,
  type BookingFieldErrors,
} from "@/lib/schemas";
import { controlClasses } from "./FormField";

const fieldOrder: BookingField[] = [
  "arrival",
  "departure",
  "divers",
  "certification",
  "email",
];

function isBookingField(name: string): name is BookingField {
  return (fieldOrder as string[]).includes(name);
}

/**
 * Client side validation with the same Zod schema the server action uses.
 * Blocks submit and focuses the first invalid field; clears a field's error as it changes.
 */
export function useBookingValidation(serverErrors: BookingFieldErrors) {
  const [clientErrors, setClientErrors] = useState<BookingFieldErrors | null>(
    null,
  );
  const errors = clientErrors ?? serverErrors;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const result = parseBooking(new FormData(event.currentTarget));
    if (result.success) {
      setClientErrors(null);
      return;
    }
    event.preventDefault();
    setClientErrors(result.fieldErrors);
    const first = fieldOrder.find((field) => result.fieldErrors[field]);
    if (first) {
      event.currentTarget
        .querySelector<HTMLElement>(`[name="${first}"]`)
        ?.focus();
    }
  }

  function handleChange(event: ChangeEvent<HTMLFormElement>) {
    const name = (event.target as { name?: unknown }).name;
    if (typeof name !== "string" || !isBookingField(name)) return;
    setClientErrors((current) => {
      if (!current?.[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  /** aria and class props for the control of one field. */
  function fieldProps(field: BookingField) {
    const error = errors[field];
    return {
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `booking-${field}-error` : undefined,
      className: controlClasses(Boolean(error)),
    };
  }

  return { errors, handleSubmit, handleChange, fieldProps };
}
