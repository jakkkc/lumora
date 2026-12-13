"use client";

import Link from "next/link";
import { useEffect } from "react";
import { whatsappLink } from "@/lib/contact";

export default function ErrorPage({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="px-5 py-28 sm:px-8 sm:py-40">
      <div className="mx-auto max-w-6xl">
        <h1 className="max-w-md text-4xl sm:text-5xl">something went wrong</h1>
        <p className="mt-6 max-w-md font-serif text-xl italic text-muted">
          Please try again. If it keeps happening, message us on WhatsApp.
        </p>
        <p className="mt-8 flex flex-wrap gap-6 text-sm tracking-widest">
          <button type="button" onClick={() => retry()} className="nav-link">Try again</button>
          <Link href="/" className="nav-link">Back to home</Link>
          <a href={whatsappLink()} className="nav-link">WhatsApp</a>
        </p>
      </div>
    </section>
  );
}
