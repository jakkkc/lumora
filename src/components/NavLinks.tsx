"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TOURS_READY } from "@/lib/config";

const links = [
  { href: "/stays", label: "Stays" },
  { href: "/rides", label: "Rides" },
  ...(TOURS_READY ? [{ href: "/tours", label: "Tours" }] : []),
];

export default function NavLinks() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="flex items-center gap-4 text-sm tracking-wide sm:gap-9 sm:tracking-widest">
      {links.map((l) => {
        const active = pathname === l.href || pathname.startsWith(l.href + "/");
        return (
          <Link key={l.href} href={l.href} className="nav-link" aria-current={active ? "page" : undefined}>
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
