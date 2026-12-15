import Link from "next/link";
import { WavesIcon } from "@phosphor-icons/react/ssr";

type LogoProps = {
  name: string;
};

export function Logo({ name }: LogoProps) {
  return (
    <Link
      href="/"
      className="inline-flex min-h-11 items-center gap-2 body-strong whitespace-nowrap text-foam"
    >
      <WavesIcon size={20} className="text-lagoon" aria-hidden="true" />
      {name}
    </Link>
  );
}
