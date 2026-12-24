"use client";
import { useSyncExternalStore } from "react";

/** Tiny shared flag: flips to true the moment the intro starts lifting, so the page animates in under it. */
let ready = false;
const subs = new Set<() => void>();

export function markIntroReady() {
  if (ready) return;
  ready = true;
  subs.forEach((f) => f());
}

export function useIntroReady() {
  return useSyncExternalStore(
    (f) => { subs.add(f); return () => subs.delete(f); },
    () => ready,
    () => false,
  );
}
