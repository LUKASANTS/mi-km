"use client";

export type ShareData = { title?: string; text?: string; url?: string };
export type ShareResult =
  | { success: true; method: "share" | "clipboard" }
  | { success: false; method: "abort" | "none" };

/**
 * Compartilha via Web Share API com fallback pra clipboard.
 */
export async function share(data: ShareData): Promise<ShareResult> {
  if (typeof navigator !== "undefined" && (navigator as Navigator).share) {
    try {
      await (navigator as Navigator).share(data);
      return { success: true, method: "share" };
    } catch (err) {
      const name = (err as Error)?.name;
      if (name === "AbortError") return { success: false, method: "abort" };
    }
  }
  try {
    const text = [data.title, data.text, data.url].filter(Boolean).join("\n");
    await navigator.clipboard.writeText(text);
    return { success: true, method: "clipboard" };
  } catch {
    return { success: false, method: "none" };
  }
}
