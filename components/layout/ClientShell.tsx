"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Action, Chrome, PlaceholderPageContent } from "@/content/types";

/** What client scoped UI outside the page tree (the branded 404) needs to know. */
export type ClientShellValue = {
  homeHref: string;
  homeLabel: string;
  primaryAction: Action;
  notFound: PlaceholderPageContent;
  chrome: Chrome;
};

const ClientShellContext = createContext<ClientShellValue | null>(null);

type ClientShellProviderProps = {
  value: ClientShellValue;
  children: ReactNode;
};

/**
 * not-found.tsx gets no route params, so the client layout passes the client's 404 copy
 * and links down through context instead.
 */
export function ClientShellProvider({
  value,
  children,
}: ClientShellProviderProps) {
  return (
    <ClientShellContext.Provider value={value}>
      {children}
    </ClientShellContext.Provider>
  );
}

export function useClientShell() {
  return useContext(ClientShellContext);
}
