"use client";

import { useClientShell } from "@/components/layout/ClientShell";
import { PlaceholderPage } from "./PlaceholderPage";

export function ClientNotFound() {
  const shell = useClientShell();
  // Always rendered inside ClientShellProvider (app/[client]/layout.tsx).
  if (!shell) return null;

  return (
    <PlaceholderPage
      content={shell.notFound}
      primaryAction={shell.primaryAction}
      homeHref={shell.homeHref}
      homeLabel={shell.homeLabel}
      chrome={shell.chrome}
    />
  );
}
