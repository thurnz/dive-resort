import { cn } from "@/lib/utils";

type EyebrowProps = {
  text: string;
  className?: string;
};

export function Eyebrow({ text, className }: EyebrowProps) {
  return <p className={cn("mb-3 eyebrow text-lagoon", className)}>{text}</p>;
}
