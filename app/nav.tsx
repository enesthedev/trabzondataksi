"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import logoInk from "./images/trabzondataksi.svg";

const links = [
  { label: "Hizmetler", href: "#hizmetler" },
  { label: "Tanışalım", href: "#hikaye" },
  { label: "Yorumlar", href: "#yorumlar" },
  { label: "Sorular", href: "#sss" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[color-mix(in_oklab,var(--brand-yellow)_92%,white)]/85 backdrop-blur-md supports-[backdrop-filter]:bg-[color-mix(in_oklab,var(--brand-yellow)_88%,white)]/70">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[color-mix(in_oklab,var(--brand-ink)_14%,transparent)]"
      />
      <div className="relative mx-auto flex max-w-[1480px] items-center justify-between gap-8 px-6 pt-5 pb-3 lg:grid lg:grid-cols-[auto_1fr_auto] lg:px-10 lg:pt-6 lg:pb-4">
        <Link
          href="#top"
          aria-label="Trabzon Taksi anasayfa"
          className="relative z-10"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoInk.src}
            alt="Trabzonda Taksi"
            width={1480}
            height={760}
            className="h-14 w-auto select-none lg:h-16"
            draggable={false}
          />
        </Link>

        <nav
          aria-label="Birincil navigasyon"
          className="hidden lg:flex lg:items-center lg:justify-center"
        >
          <ul className="flex items-center gap-1">
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group relative inline-flex items-center px-4 py-2 text-[13px] font-medium uppercase tracking-[0.16em] text-[var(--brand-ink)]"
                >
                  <span className="relative">
                    {item.label}
                    <span
                      aria-hidden
                      className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[var(--brand-ink)] transition-[width] duration-300 ease-out group-hover:w-full"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+905527517061"
            aria-label="7/24 hemen ara"
            className="hidden items-center gap-2.5 text-[var(--brand-ink)] xl:inline-flex"
          >
            <span className="grid size-9 place-items-center rounded-full border-[1.5px] border-[var(--brand-ink)] text-[var(--brand-ink)]">
              <Phone className="size-3.5" strokeWidth={2.6} />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[9px] font-medium uppercase tracking-[0.22em] text-[color-mix(in_oklab,var(--brand-ink)_55%,transparent)]">
                7/24 hemen ara
              </span>
              <span className="font-mono text-[13px] font-semibold tabular-nums">
                +90 552 751 70 61
              </span>
            </span>
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Menüyü aç"
                className="grid size-11 place-items-center rounded-full border border-[color-mix(in_oklab,var(--brand-ink)_18%,transparent)] bg-white/80 text-[var(--brand-ink)] backdrop-blur-md transition-colors hover:bg-[var(--brand-ink)] hover:text-[var(--brand-cream)] lg:hidden"
              >
                <Menu className="size-5" strokeWidth={2.2} />
              </button>
            </SheetTrigger>
            <SheetContent
              side="top"
              showCloseButton={false}
              className="border-b-0 bg-[var(--brand-cream)] text-[var(--brand-ink)] data-[side=top]:max-h-[100dvh] data-[side=top]:h-[100dvh]"
            >
              <SheetTitle className="sr-only">Site menüsü</SheetTitle>
              <div className="flex h-full flex-col px-6 pt-5 pb-10">
                <div className="flex items-center justify-between">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logoInk.src}
                    alt="Trabzonda Taksi"
                    width={1480}
                    height={760}
                    className="h-14 w-auto select-none lg:h-16"
                    draggable={false}
                  />
                  <SheetClose
                    aria-label="Menüyü kapat"
                    className="grid size-11 place-items-center rounded-full border border-[color-mix(in_oklab,var(--brand-ink)_18%,transparent)] bg-white/70 text-[var(--brand-ink)] transition-colors hover:bg-[var(--brand-ink)] hover:text-[var(--brand-cream)]"
                  >
                    <span aria-hidden className="text-xl leading-none">
                      ×
                    </span>
                  </SheetClose>
                </div>

                <nav
                  aria-label="Mobil navigasyon"
                  className="mt-12 flex flex-col gap-1"
                >
                  {links.map((item, idx) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline justify-between border-b border-[color-mix(in_oklab,var(--brand-ink)_12%,transparent)] py-5"
                    >
                      <span className="text-display text-[40px] leading-none tracking-tight transition-transform group-hover:translate-x-1">
                        {item.label}
                      </span>
                      <span className="font-mono text-xs text-[color-mix(in_oklab,var(--brand-ink)_45%,transparent)]">
                        0{idx + 1}
                      </span>
                    </Link>
                  ))}
                </nav>

                <div className="mt-auto flex flex-col gap-4 pt-10">
                  <a
                    href="tel:+905527517061"
                    aria-label="7/24 hemen ara"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand-ink)] px-6 py-4 text-[var(--brand-cream)]"
                  >
                    <Phone className="size-4" strokeWidth={2.4} />
                    <span className="font-mono text-sm tabular-nums">
                      +90 552 751 70 61
                    </span>
                  </a>
                  <a
                    href="https://wa.me/905527517061"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp'tan yaz"
                    className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[var(--brand-ink)] px-6 py-4 text-sm font-semibold text-[var(--brand-ink)]"
                  >
                    WhatsApp&apos;tan yaz
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
