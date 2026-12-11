"use client";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
/** True only on the client after hydration — prevents localStorage-driven hydration mismatches. */
export function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
