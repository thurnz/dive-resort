import { Button } from "@/components/ui/Button";

type FormSubmitProps = {
  pending: boolean;
  label: string;
  pendingLabel: string;
  /** Error that isn't tied to one field, such as a failed send. */
  formError?: string;
};

/** Form level error, then the full width submit button with its loading state. */
export function FormSubmit({
  pending,
  label,
  pendingLabel,
  formError,
}: FormSubmitProps) {
  return (
    <>
      {formError ? (
        <p role="alert" className="body-sm text-glass-ink">
          {formError}
        </p>
      ) : null}
      <Button
        type="submit"
        disabled={pending}
        aria-busy={pending}
        className="w-full"
      >
        {pending ? pendingLabel : label}
      </Button>
    </>
  );
}
