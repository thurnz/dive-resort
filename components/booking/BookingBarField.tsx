import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BookingBarFieldProps = {
  id: string;
  label: string;
  hasError: boolean;
  className?: string;
  children: ReactNode;
};

/**
 * One cell of the booking bar: an uppercase label over a borderless control (DESIGN.md §7, Booking bar).
 * The label sits on top of the control's padding, so the whole cell is the control's hit area.
 * On error the label turns sand; the message itself is listed under the bar.
 */
export function BookingBarField({
  id,
  label,
  hasError,
  className,
  children,
}: BookingBarFieldProps) {
  return (
    <div className={cn("relative min-w-0", className)}>
      <label
        htmlFor={id}
        className={cn(
          "pointer-events-none absolute top-3 left-4 field-label transition-colors duration-300 ease-out-expo",
          hasError ? "text-accent" : "text-ink-muted",
        )}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

/** Borderless control: 16/24 ink at 500, room above for the label. Date pickers follow the theme's color scheme. */
export const barControlClasses =
  "block min-h-11 w-full min-w-0 rounded bg-transparent px-4 pt-8 pb-3 body font-medium text-ink placeholder:text-ink-muted";
