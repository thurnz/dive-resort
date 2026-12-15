type FormSuccessProps = {
  title: string;
  message: string;
};

/** Replaces a form once it's sent: a calm, specific confirmation. */
export function FormSuccess({ title, message }: FormSuccessProps) {
  return (
    <div role="status" className="flex flex-col gap-2">
      <h3 className="heading-6 text-glass-ink">{title}</h3>
      <p className="body text-glass-muted">{message}</p>
    </div>
  );
}
