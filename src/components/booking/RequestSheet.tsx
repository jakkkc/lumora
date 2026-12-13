"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import { whatsappLink } from "@/lib/contact";
import StickyRequestBar from "./StickyRequestBar";

/*
  Wide screens: the request form sits beside the listing, all in one piece.
  Phones: the same form (one copy, same fields) opens as a full screen sheet, one step at a time.
  A <dialog> is used so the sheet covers the page and keeps the keyboard inside it.
*/

const STEPS = ["Your dates", "About you", "Check and send"];

const Sheet = createContext<{ step: number; go: (n: number) => void; next: () => void }>({
  step: 1,
  go: () => {},
  next: () => {},
});

/** One step of the form. `blocked` stops "Next" while something here still needs fixing. */
export function Step({ n, blocked, children }: { n: number; blocked?: boolean; children: React.ReactNode }) {
  const { step, go, next } = useContext(Sheet);
  const nav = "rounded-full px-6 py-3 text-sm tracking-widest";

  return (
    <div data-step={n} data-blocked={blocked ? "true" : undefined} className={step === n ? "" : "max-lg:hidden"}>
      <div className="flex flex-col">{children}</div>
      <div className="sticky bottom-0 mt-6 flex gap-3 bg-bg py-3 lg:hidden">
        {n > 1 && (
          <button type="button" onClick={() => go(n - 1)} className={`${nav} border border-line`}>
            Back
          </button>
        )}
        {n < STEPS.length && (
          <button type="button" onClick={next} disabled={blocked} className={`${nav} flex-1 bg-accent text-on-accent disabled:opacity-50`}>
            Next
          </button>
        )}
      </div>
    </div>
  );
}

export default function RequestSheet({
  title,
  price,
  unit,
  label,
  children,
}: {
  title: string;
  price: string;
  unit: string;
  label: string;
  children: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const invalid = useRef<HTMLInputElement | null>(null);
  const [step, setStep] = useState(1);
  const chat = whatsappLink(`Hello Lumora, I am interested in ${title}.`);

  const isSheet = () => !!dialog.current?.matches(":modal");
  const open = () => dialog.current?.showModal();
  const close = () => dialog.current?.close();

  function go(n: number) {
    setStep(n);
    dialog.current?.scrollTo({ top: 0 });
  }

  function next() {
    const box = dialog.current?.querySelector<HTMLElement>(`[data-step="${step}"]`);
    if (!box || box.dataset.blocked) return;
    const fields = box.querySelectorAll<HTMLInputElement>("input, textarea, select");
    for (const field of fields) {
      if (!field.checkValidity()) {
        field.reportValidity();
        return;
      }
    }
    go(step + 1);
  }

  // Turning a tablet sideways can reach the wide layout, where the form is part of the page.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const onChange = () => wide.matches && dialog.current?.close();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  // A field on another step failed the final check: show its message once that step is on screen.
  useEffect(() => {
    invalid.current?.reportValidity();
    invalid.current = null;
  }, [step]);

  return (
    <>
      <div id="request-cta" className="flex gap-3 lg:hidden">
        <button type="button" onClick={open} className="flex-1 bg-accent px-6 py-3.5 text-sm tracking-widest text-on-accent">
          {label}
        </button>
        <a href={chat} target="_blank" rel="noopener noreferrer" className="grid place-items-center border border-accent px-5 text-sm tracking-widest">
          WhatsApp
        </a>
      </div>

      <dialog
        ref={dialog}
        className="sheet"
        aria-label={label}
        onInvalidCapture={(e) => {
          const field = e.target as HTMLInputElement;
          const n = Number(field.closest<HTMLElement>("[data-step]")?.dataset.step);
          // Every failing field reports; only the first one in the form decides where to go.
          const first = field.form?.querySelector("input:invalid, select:invalid, textarea:invalid");
          if (isSheet() && field === first && n && n !== step) {
            invalid.current = field;
            setStep(n);
          }
        }}
        onKeyDown={(e) => {
          const t = e.target;
          if (e.key === "Enter" && isSheet() && step < STEPS.length && t instanceof HTMLInputElement && t.type !== "checkbox") {
            e.preventDefault();
            next();
          }
        }}
        onClick={(e) => {
          // The policies are on the page behind the sheet.
          if (isSheet() && (e.target as HTMLElement).closest('a[href="#policies"]')) {
            e.preventDefault();
            close();
            document.getElementById("policies")?.scrollIntoView({ block: "start" });
          }
        }}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-bg px-5 py-3 lg:hidden">
          <div className="min-w-0">
            <p className="truncate text-sm">{title}</p>
            <p className="text-xs text-muted" aria-live="polite">
              Step {step} of {STEPS.length}: {STEPS[step - 1]}
            </p>
          </div>
          <button type="button" onClick={close} aria-label="Close" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line">
            <Icon name="close" size={18} />
          </button>
        </div>
        <Sheet.Provider value={{ step, go, next }}>{children}</Sheet.Provider>
      </dialog>

      <StickyRequestBar price={price} unit={unit} label={label} chat={chat} onRequest={open} />
    </>
  );
}
