import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type FormFieldProps = {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
};

/** Label above, control, then an inline error (DESIGN.md §7, Booking form). */
export function FormField({
  id,
  label,
  error,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="label text-glass-muted">
        {label}
      </label>
      {children}
      {error ? (
        // TODO(design): error text color isn't specified; the action color is reserved for the primary action, so glass-ink is used.
        <p id={`${id}-error`} className="body-sm text-glass-ink">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Classes for inputs and selects; the border switches to the action color on error. */
export function controlClasses(hasError: boolean) {
  return cn(
    "min-h-11 w-full rounded-lg border bg-control p-3 body text-control-ink placeholder:text-control-placeholder",
    hasError ? "border-action" : "border-line-strong",
  );
}
