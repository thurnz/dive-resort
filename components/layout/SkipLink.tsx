type SkipLinkProps = {
  label: string;
};

export function SkipLink({ label }: SkipLinkProps) {
  return (
    <a
      href="#main"
      className="sr-only z-60 rounded-full bg-foam px-4 py-3 label text-abyss focus:not-sr-only focus:fixed focus:top-6 focus:left-6"
    >
      {label}
    </a>
  );
}
