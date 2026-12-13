"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/**
 * A slim bar at the bottom of the phone screen with the price, WhatsApp and a button that opens the request sheet.
 * It slides away while the same buttons, or the footer, are on screen.
 */
export default function StickyRequestBar({
  price,
  unit,
  label,
  chat,
  onRequest,
}: {
  price: string;
  unit: string;
  label: string;
  chat: string;
  onRequest: () => void;
}) {
  const [ready, setReady] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => setReady(true), []);

  useEffect(() => {
    const buttons = document.getElementById("request-cta");
    if (!buttons) return;
    const footer = document.querySelector("footer");
    const inView = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inView.add(e.target);
          else inView.delete(e.target);
        }
        setShow(inView.size === 0);
      },
      { threshold: 0.05 }
    );
    io.observe(buttons);
    if (footer) io.observe(footer);
    return () => io.disconnect();
  }, [ready]);

  if (!ready) return null;

  return createPortal(
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 px-5 pt-3 backdrop-blur transition-transform duration-300 lg:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2">
        <p className="min-w-0 leading-tight">
          <span className="block text-base">{price}</span>
          <span className="block text-xs text-muted">{unit}</span>
        </p>
        <div className="flex gap-2">
          <a
            href={chat}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={show ? 0 : -1}
            className="grid place-items-center rounded-full border border-accent px-3 text-sm"
          >
            WhatsApp
          </a>
        <button
          type="button"
          tabIndex={show ? 0 : -1}
          onClick={onRequest}
          aria-label={label}
          className="rounded-full bg-accent px-5 py-3 text-sm tracking-widest text-on-accent transition-opacity hover:opacity-90"
        >
          Request
        </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
