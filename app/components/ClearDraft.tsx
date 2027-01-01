"use client";
import { useEffect } from "react";
import { clearDraft } from "./formDraft";

/** Forgets a saved form once it has gone through. */
export function ClearDraft({ name }: { name: string }) {
  useEffect(() => clearDraft(name), [name]);
  return null;
}
