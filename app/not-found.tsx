import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="grain relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--brand-yellow)] px-6 text-center text-[var(--brand-ink)]">
      <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[color-mix(in_oklab,var(--brand-ink)_60%,transparent)]">
        404 · sapak yok
      </span>
      <p className="text-display mt-6 text-[clamp(6rem,18vw,14rem)] leading-none tracking-tight">
        404
      </p>
      <h1 className="text-display mt-4 text-[clamp(1.75rem,4vw,2.75rem)] text-balance">
        Bu sokak Trabzon&apos;da değil.
      </h1>
      <p className="mt-4 max-w-md text-base text-[color-mix(in_oklab,var(--brand-ink)_70%,transparent)]">
        Aradığın sayfa bulunamadı. Hadi seni ana caddeye geri götürelim.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-3 rounded-full bg-[var(--brand-ink)] px-6 py-3 text-sm font-semibold text-[var(--brand-cream)] transition-transform hover:-translate-y-0.5"
      >
        Anasayfaya dön
      </Link>
    </main>
  );
}
