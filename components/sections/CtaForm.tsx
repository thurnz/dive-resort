import { requestAvailability, sendInquiry } from "@/app/actions";
import type { CtaFormContent } from "@/content/types";
import { BookingForm } from "@/components/booking/BookingForm";
import { InquiryForm } from "@/components/booking/InquiryForm";

type CtaFormProps = {
  form: CtaFormContent;
  clientSlug: string;
};

/** Picks the client's form and binds its server action to the client, so errors use that client's copy. */
export function CtaForm({ form, clientSlug }: CtaFormProps) {
  if (form.kind === "inquiry") {
    return (
      <InquiryForm content={form} action={sendInquiry.bind(null, clientSlug)} />
    );
  }
  return (
    <BookingForm
      content={form}
      action={requestAvailability.bind(null, clientSlug)}
    />
  );
}
