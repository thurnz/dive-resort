type FormSuccessProps = {
  title: string;
  message: string;
};

/**
 * Replaces a form once it's sent: a calm, specific confirmation.
 * Rises 8px and fades in over 400ms as it mounts; reduced motion: fade only.
 */
export function FormSuccess({ title, message }: FormSuccessProps) {
  return (
    <div
      role="status"
      className="flex flex-col gap-2 transition duration-400 ease-out-expo starting:translate-y-2 starting:opacity-0 motion-reduce:starting:translate-y-0"
    >
      <h3 className="heading-6 text-glass-ink">{title}</h3>
      <p className="body text-glass-muted">{message}</p>
    </div>
  );
}
