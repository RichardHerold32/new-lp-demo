"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Cloudflare Turnstile for the enquiry forms, run invisibly.
 *
 * The widget is rendered into an empty container inside the form with
 * `execution: "execute"` and `appearance: "interaction-only"`, so nothing is
 * shown: the challenge runs only when the visitor submits (getToken), and
 * Cloudflare draws its box only in the rare case it needs the visitor to click.
 * The token goes to /api/enquiry as `turnstileToken`, where it is verified
 * with the secret key before the lead is forwarded.
 *
 * NEXT_PUBLIC_TURNSTILE_SITE_KEY is inlined at build time. Without it the
 * hook is disabled: getToken resolves to "" and the route skips verification
 * when it has no secret either (local development). The static export posts
 * to the lead API directly, so it passes `active = false` and never loads it.
 */

export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
/** How long a submit waits for Cloudflare before giving up. */
const TOKEN_TIMEOUT_MS = 20_000;

type TurnstileApi = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string | undefined;
  execute: (widgetId: string) => void;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let loading: Promise<TurnstileApi> | null = null;

/** Loads api.js once per page; every form shares the promise. */
function loadTurnstile(): Promise<TurnstileApi> {
  if (loading) return loading;
  loading = new Promise<TurnstileApi>((resolve, reject) => {
    if (window.turnstile) return resolve(window.turnstile);
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile did not initialise")));
    script.onerror = () => {
      loading = null;
      reject(new Error("Turnstile script failed to load"));
    };
    document.head.appendChild(script);
  });
  return loading;
}

type Pending = { resolve: (token: string) => void; reject: (err: Error) => void; timer: ReturnType<typeof setTimeout> };

export class TurnstileError extends Error {}

/** `active` = false disables the hook entirely (the static export has no server to verify a token). */
export function useTurnstile(active = true) {
  const enabled = active && Boolean(TURNSTILE_SITE_KEY);
  // The container is tracked as state through a callback ref, so the widget is rendered again whenever the form
  // re-mounts its <div> (e.g. after the thank-you panel and "Submit another enquiry"), not only on first mount.
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const widget = useRef<{ api: TurnstileApi; id: string } | null>(null);
  const ready = useRef<Promise<void> | null>(null);
  const pending = useRef<Pending | null>(null);

  const settle = useCallback((token: string | null, err?: Error) => {
    const p = pending.current;
    if (!p) return;
    pending.current = null;
    clearTimeout(p.timer);
    if (token !== null) p.resolve(token);
    else p.reject(err ?? new TurnstileError("Verification failed"));
  }, []);

  // Render the (invisible) widget once the form's container is in the DOM, and again for every new container.
  useEffect(() => {
    if (!enabled || !container) return;
    let cancelled = false;
    let rendered: { api: TurnstileApi; id: string } | null = null;
    ready.current = loadTurnstile()
      .then((api) => {
        if (cancelled) return;
        const id = api.render(container, {
          sitekey: TURNSTILE_SITE_KEY,
          execution: "execute",
          appearance: "interaction-only",
          size: "flexible",
          "response-field": false,
          callback: (token: string) => settle(token),
          "error-callback": (code: string) => {
            settle(null, new TurnstileError(`Turnstile error ${code}`));
            // Returning true tells Turnstile the error was handled (no console noise).
            return true;
          },
          "expired-callback": () => settle(null, new TurnstileError("Turnstile token expired")),
          "timeout-callback": () => settle(null, new TurnstileError("Turnstile timed out")),
        });
        if (!id) throw new TurnstileError("Turnstile could not render");
        rendered = { api, id };
        widget.current = rendered;
      })
      .catch((err: unknown) => {
        if (!cancelled) throw err;
      });
    // Swallow here; getToken surfaces the failure at submit time.
    ready.current.catch(() => {});
    return () => {
      cancelled = true;
      settle(null, new TurnstileError("Form closed"));
      if (rendered) {
        try {
          rendered.api.remove(rendered.id);
        } catch {
          /* already gone */
        }
      }
      widget.current = null;
      ready.current = null;
    };
  }, [enabled, settle, container]);

  /**
   * Runs the challenge and resolves with a fresh, single-use token. Rejects
   * with TurnstileError if Cloudflare cannot be reached or fails the visitor.
   */
  const getToken = useCallback(async (): Promise<string> => {
    if (!enabled) return "";
    try {
      await ready.current;
    } catch {
      throw new TurnstileError("Could not load the verification service");
    }
    const w = widget.current;
    if (!w) throw new TurnstileError("Verification is not ready yet");
    settle(null, new TurnstileError("Superseded"));
    return new Promise<string>((resolve, reject) => {
      pending.current = {
        resolve,
        reject,
        timer: setTimeout(() => settle(null, new TurnstileError("Verification took too long")), TOKEN_TIMEOUT_MS),
      };
      // Tokens are single-use: reset clears the last one, execute runs a new challenge.
      w.api.reset(w.id);
      w.api.execute(w.id);
    });
  }, [enabled, settle]);

  return { enabled, containerRef: setContainer, getToken };
}
