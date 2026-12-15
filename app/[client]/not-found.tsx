import type { Metadata } from "next";
import { ClientNotFound } from "@/components/sections/ClientNotFound";

export const metadata: Metadata = {
  title: "Page not found",
};

/** Branded 404 inside a client's chrome, for unknown sub pages such as /passion-dive/nope. */
export default function NotFound() {
  return <ClientNotFound />;
}
