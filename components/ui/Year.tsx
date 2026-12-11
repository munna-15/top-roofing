"use client";
import { useSyncExternalStore } from "react";
import { site } from "@/config";

const subscribe = () => () => {};

export default function Year() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(), // browser
    () => site.footer.year, // server / prerender
  );

  return <>{year}</>;
}
