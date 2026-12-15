"use client";

import { useActionState } from "react";
import type { InquiryFormContent } from "@/content/types";
import {
  inquiryFields,
  parseInquiry,
  type FormState,
  type InquiryField,
} from "@/lib/schemas";
import { FormField } from "./FormField";
import { FormSubmit } from "./FormSubmit";
import { FormSuccess } from "./FormSuccess";
import { useFormValidation } from "./useFormValidation";

type InquiryState = FormState<InquiryField>;

type InquiryFormProps = {
  content: InquiryFormContent;
  /** Server action bound to the client slug (see Cta.tsx). */
  action: (state: InquiryState, formData: FormData) => Promise<InquiryState>;
};

const initialState: InquiryState = { status: "idle" };

/** Passion Dive: the fields from their contact form, plus date and group size their FAQ asks for. */
export function InquiryForm({ content, action }: InquiryFormProps) {
  const [state, formAction, pending] = useActionState(action, initialState);
  const { errors, handleSubmit, handleChange, fieldProps } = useFormValidation({
    fields: inquiryFields,
    parse: (formData) => parseInquiry(formData, content.errors),
    idPrefix: "inquiry",
    serverErrors: state.status === "error" ? state.fieldErrors : {},
  });

  if (state.status === "success") {
    return (
      <FormSuccess
        title={content.successTitle}
        message={content.successMessage
          .replace("{name}", state.name ?? "")
          .replace("{email}", state.email)}
      />
    );
  }

  const { labels } = content;
  const optional = (label: string) => `${label} (${content.optionalLabel})`;
  const formError = state.status === "error" ? state.formError : undefined;

  return (
    <form
      action={formAction}
      onSubmit={handleSubmit}
      onChange={handleChange}
      noValidate
      aria-labelledby="inquiry-title"
      className="flex flex-col gap-4"
    >
      <h3 id="inquiry-title" className="heading-6 text-glass-ink">
        {content.title}
      </h3>

      <div className="grid gap-4 md:grid-cols-2">
        <FormField id="inquiry-name" label={labels.name} error={errors.name}>
          <input
            id="inquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder={content.placeholders.name}
            {...fieldProps("name")}
          />
        </FormField>
        <FormField id="inquiry-email" label={labels.email} error={errors.email}>
          <input
            id="inquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder={content.placeholders.email}
            {...fieldProps("email")}
          />
        </FormField>
        <FormField
          id="inquiry-interest"
          label={labels.interest}
          error={errors.interest}
          className="md:col-span-2"
        >
          <select
            id="inquiry-interest"
            name="interest"
            required
            defaultValue=""
            {...fieldProps("interest")}
          >
            <option value="" disabled>
              {content.interestPrompt}
            </option>
            {content.interestOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </FormField>
        <FormField
          id="inquiry-date"
          label={optional(labels.date)}
          error={errors.date}
        >
          <input
            id="inquiry-date"
            name="date"
            type="date"
            {...fieldProps("date")}
          />
        </FormField>
        <FormField id="inquiry-party" label={labels.party} error={errors.party}>
          <select
            id="inquiry-party"
            name="party"
            defaultValue="2"
            {...fieldProps("party")}
          >
            {content.partyOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField
        id="inquiry-message"
        label={optional(labels.message)}
        error={errors.message}
      >
        <textarea
          id="inquiry-message"
          name="message"
          rows={3}
          maxLength={1000}
          placeholder={content.placeholders.message}
          {...fieldProps("message")}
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
