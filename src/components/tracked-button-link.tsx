"use client";

import type { ComponentProps } from "react";
import { ButtonLink } from "@/components/ui/button";
import { track } from "@/lib/client-store";

export function TrackedButtonLink({ event, properties, ...props }: ComponentProps<typeof ButtonLink> & { event: string; properties?: Record<string, string | number | boolean> }) {
  return <span className="contents" onClick={() => track(event, properties)}><ButtonLink {...props} /></span>;
}
