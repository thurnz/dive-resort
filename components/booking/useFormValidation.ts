"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import type { FieldErrors, ParseResult } from "@/lib/schemas";
import { controlClasses } from "./FormField";

type UseFormValidationOptions<F extends string> = {
  /** Field names in the order they appear, so focus lands on the first invalid one. */
  fields: readonly F[];
  /** The same parser the server action uses. */
  parse: (formData: FormData) => ParseResult<unknown, F>;
  /** Prefix for control ids: `${idPrefix}-${field}`. */
  idPrefix: string;
  serverErrors: FieldErrors<F>;
};

/**
 * Client side validation with the same Zod schema the server action uses.
 * Blocks submit and focuses the first invalid field; clears a field's error as it changes.
 */
export function useFormValidation<F extends string>({
  fields,
  parse,
  idPrefix,
  serverErrors,
}: UseFormValidationOptions<F>) {
  const [clientErrors, setClientErrors] = useState<FieldErrors<F> | null>(null);
  const errors = clientErrors ?? serverErrors;

  function isField(name: string): name is F {
    return (fields as readonly string[]).includes(name);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const result = parse(new FormData(event.currentTarget));
    if (result.success) {
      setClientErrors(null);
      return;
    }
    event.preventDefault();
    setClientErrors(result.fieldErrors);
    const first = fields.find((field) => result.fieldErrors[field]);
    if (first) {
      event.currentTarget
        .querySelector<HTMLElement>(`[name="${first}"]`)
        ?.focus();
    }
  }

  function handleChange(event: ChangeEvent<HTMLFormElement>) {
    const name = (event.target as { name?: unknown }).name;
    if (typeof name !== "string" || !isField(name)) return;
    setClientErrors((current) => {
      if (!current?.[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  /** aria and class props for the control of one field. */
  function fieldProps(field: F) {
    const error = errors[field];
    return {
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `${idPrefix}-${field}-error` : undefined,
      className: controlClasses(Boolean(error)),
    };
  }

  return { errors, handleSubmit, handleChange, fieldProps };
}
