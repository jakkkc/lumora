import type { Metadata } from "next";
import Link from "next/link";
import { AnimatedMark } from "@/components/Logo";
import { whatsappLink } from "@/lib/contact";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative overflow-hidden px-5 py-28 sm:px-8 sm:py-40">
      <AnimatedMark className="pointer-events-none absolute -right-24 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 text-accent opacity-60" />
      <div className="relative mx-auto max-w-6xl">
        <h1 className="max-w-md text-4xl sm:text-5xl">page not found</h1>
        <p className="mt-6 max-w-md font-serif text-xl italic text-muted">
          This page has moved or is no longer listed.
        </p>
        <p className="mt-8 flex flex-wrap gap-6 text-sm tracking-widest">
          <Link href="/" className="nav-link">Back to home</Link>
          <a href={whatsappLink()} className="nav-link">Ask us on WhatsApp</a>
        </p>
      </div>
    </section>
  );
}
