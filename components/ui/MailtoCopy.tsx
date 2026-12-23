"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check } from "@/components/ui/icons";

/**
 * Turns every `mailto:` link on the site into "copy the address".
 *
 * A mailto: click hands off to whatever mail app the operating system has
 * registered, and on most of the devices this site's visitors use (school
 * Chromebooks, phones browsing in an in-app browser, desktops with webmail
 * only) there is none, so the click does nothing at all. Copying the address
 * works everywhere and says so, with a small "Copied!" pop-up next to the
 * link that was clicked.
 *
 * It is one document-level listener rather than a prop on each link, so a
 * mailto: added anywhere later gets the same behaviour without anyone having
 * to remember to wire it up. The links keep their real `href`: without
 * JavaScript, or on right-click → "Copy email address", they still work the
 * way they always did.
 */

export type ParsedMailto = { address: string; subject: string | null };

/** Splits a mailto: href into its address and (decoded) subject line. */
export function parseMailto(href: string): ParsedMailto | null {
  if (!/^mailto:/i.test(href)) return null;
  const [rawAddress, query = ""] = href.slice("mailto:".length).split("?");
  const address = decodeURIComponent(rawAddress).trim();
  if (!address) return null;
  const subject = new URLSearchParams(query).get("subject");
  return { address, subject: subject?.trim() || null };
}

/**
 * Clipboard API first; the hidden-textarea fallback covers insecure contexts
 * (a plain-http preview) and browsers that refuse the async API. The textarea
 * goes into `host` (the open dialog, when the click came from one) because a
 * modal dialog makes everything outside it inert, and it is removed in
 * `finally` so a failed attempt never leaves a stray focusable element behind.
 */
async function copyText(text: string, host: HTMLElement): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fall through to the legacy path.
  }
  const area = document.createElement("textarea");
  try {
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    host.appendChild(area);
    area.select();
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    area.remove();
  }
}

type Toast = ParsedMailto & {
  id: number;
  ok: boolean;
  x: number;
  y: number;
  /** Rendered under the link instead of above it (link is near the top). */
  below: boolean;
  /**
   * The open <dialog> the link sits in, if any. A modal dialog lives in the
   * top layer and makes the rest of the page inert, so a pop-up rendered
   * outside it would be hidden behind it and its live region never read out.
   */
  host: HTMLElement | null;
};

const TOAST_HALF_WIDTH = 140;

export function MailtoCopy() {
  const [toast, setToast] = useState<Toast | null>(null);
  // Set a beat after the toast mounts, so the live region already exists when
  // its text changes; text inserted together with a new region is often not
  // announced.
  const [announcement, setAnnouncement] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const announceTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const onClick = async (event: MouseEvent) => {
      // Leave modified clicks and anything another handler already claimed
      // to the browser.
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>('a[href^="mailto:" i]');
      if (!link) return;
      const parsed = parseMailto(link.getAttribute("href") ?? "");
      if (!parsed) return;

      event.preventDefault();
      const dialog = link.closest("dialog");
      const host = dialog && dialog.open ? dialog : null;
      const ok = await copyText(parsed.address, host ?? document.body);

      const rect = link.getBoundingClientRect();
      const below = rect.top < 96;
      const x = Math.min(
        Math.max(rect.left + rect.width / 2, TOAST_HALF_WIDTH + 8),
        window.innerWidth - TOAST_HALF_WIDTH - 8
      );
      setToast({
        ...parsed,
        ok,
        id: Date.now(),
        x,
        y: below ? rect.bottom : rect.top,
        below,
        host,
      });

      setAnnouncement("");
      clearTimeout(announceTimer.current);
      announceTimer.current = setTimeout(
        () =>
          setAnnouncement(
            ok
              ? `${parsed.address} copied to the clipboard${
                  parsed.subject ? `. Suggested subject: ${parsed.subject}` : ""
                }`
              : `Could not copy automatically. The address is ${parsed.address}`
          ),
        50
      );

      // A success confirmation clears itself. A failure stays until the
      // visitor closes it: it is the only place the address may be shown, and
      // they need time to select it.
      clearTimeout(timer.current);
      if (ok) {
        timer.current = setTimeout(() => setToast(null), parsed.subject ? 4000 : 2200);
      }
    };

    // Scrolling away dismisses a success pop-up, which is pinned to where the
    // link was; a failure pop-up waits for Close or Escape.
    const onScroll = () => setToast((t) => (t && t.ok ? null : t));
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setToast(null);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer.current);
      clearTimeout(announceTimer.current);
    };
  }, []);

  const status = (
    <span role="status" aria-live="polite" className="sr-only">
      {toast ? announcement : ""}
    </span>
  );

  if (!toast) return status;

  const popup = (
    <div
      key={toast.id}
      // A success pop-up is visual only (the live region speaks for it). A
      // failure pop-up has a control and selectable text, so it stays exposed.
      aria-hidden={toast.ok ? true : undefined}
      data-testid="mailto-toast"
      className={`fixed z-[60] w-max max-w-[280px] rounded-[4px] border border-court/50 bg-ink px-3.5 py-2.5 text-paper shadow-[var(--shadow-lift)] motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-200 ${
        toast.ok ? "pointer-events-none" : ""
      }`}
      style={{
        left: toast.x,
        top: toast.y,
        transform: toast.below
          ? "translate(-50%, 10px)"
          : "translate(-50%, calc(-100% - 10px))",
      }}
    >
      <p className="flex items-center gap-1.5 text-sm font-semibold">
        {toast.ok ? (
          <>
            <Check className="size-4 text-court" />
            Copied!
          </>
        ) : (
          "Copy this address:"
        )}
      </p>
      <p
        className={`mt-0.5 break-all font-mono text-xs ${
          toast.ok ? "text-paper/70" : "select-all text-paper"
        }`}
      >
        {toast.address}
      </p>
      {toast.subject ? (
        <p className="mt-1.5 text-xs leading-snug text-paper/60">
          Subject: <span className="text-paper">{toast.subject}</span>
        </p>
      ) : null}
      {toast.ok ? null : (
        <button
          type="button"
          onClick={() => setToast(null)}
          className="mt-2 rounded-[3px] border border-paper/30 px-2.5 py-1 text-xs font-medium text-paper transition-colors hover:border-court focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
        >
          Close
        </button>
      )}
    </div>
  );

  // Inside an open modal dialog, render into it: anything outside is inert
  // and hidden beneath the top layer.
  return toast.host ? (
    <>
      {createPortal(
        <>
          {popup}
          {status}
        </>,
        toast.host
      )}
    </>
  ) : (
    <>
      {popup}
      {status}
    </>
  );
}
