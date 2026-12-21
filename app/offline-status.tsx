"use client";

import { useOffline } from "next/offline";

export function OfflineStatus() {
  const offline = useOffline();
  return <p role="status">{offline ? "Waiting for connection…" : ""}</p>;
}
