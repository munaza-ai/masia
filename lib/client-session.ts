"use client";

const SESSION_KEY = "masia_session_id";

/** Stable per-browser id used for affiliate click attribution (not a user identity). */
export function getClientSessionId(): string {
  if (typeof window === "undefined") return "server";
  let id = window.localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    window.localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}
