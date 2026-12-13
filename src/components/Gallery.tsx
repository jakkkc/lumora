"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Mark } from "./Logo";
import { imageUrl } from "@/lib/format";

type Img = { path: string; alt: string | null };

/** Photos in a strip that can be swiped. Wider screens also get thumbnails to click. */
export default function Gallery({ images, title }: { images: Img[]; title: string }) {
  const [i, setI] = useState(0);
  const strip = useRef<HTMLDivElement>(null);

  if (images.length === 0) {
    return (
      <div className="grid aspect-[4/3] place-items-center rounded-2xl bg-surface" aria-hidden="true">
        <Mark className="h-32 w-32 text-accent opacity-30" />
      </div>
    );
  }

  function show(n: number) {
    const el = strip.current;
    el?.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  }

  return (
    <div>
      <div className="relative -mx-5 sm:mx-0">
        <div
          ref={strip}
          onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="flex snap-x snap-mandatory overflow-x-auto bg-surface [scrollbar-width:none] sm:rounded-2xl [&::-webkit-scrollbar]:hidden"
        >
          {images.map((im, n) => (
            <div key={im.path} className="relative aspect-[4/3] w-full shrink-0 snap-center">
              <Image
                src={imageUrl(im.path)}
                alt={im.alt ?? `${title}, photo ${n + 1}`}
                fill
                priority={n === 0}
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        {images.length > 1 && (
          <p className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-navy/75 px-3 py-1 text-xs text-cream">
            {i + 1} / {images.length}
          </p>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 hidden grid-cols-5 gap-3 sm:grid">
          {images.map((im, n) => (
            <button
              key={im.path}
              type="button"
              onClick={() => show(n)}
              aria-label={`Show photo ${n + 1} of ${images.length}`}
              aria-current={n === i}
              className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-surface transition-opacity ${
                n === i ? "opacity-100 ring-1 ring-accent" : "opacity-60 hover:opacity-100"
              }`}
            >
              <Image src={imageUrl(im.path)} alt="" fill sizes="12vw" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
