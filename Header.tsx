"use client";

import Link from "next/link";
import { useState } from "react";

const NAV = [
  { href: "/", label: "Home", jp: "トップ" },
  { href: "/works", label: "Works", jp: "実績" },
  { href: "/about", label: "About", jp: "私たちについて" },
  { href: "/service", label: "Service", jp: "サービス" },
  { href: "/contact", label: "Contact", jp: "お問い合わせ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-ember-glow/15 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <Link href="/" className="group flex items-baseline gap-2" onClick={() => setOpen(false)}>
          <span className="font-display text-xl tracking-widest text-cream md:text-2xl">
            灯<span className="text-ember-light"> AKARI</span>
          </span>
          <span className="hidden font-display text-[10px] tracking-widest2 text-ember-glow/70 md:inline">
            CREATIVE
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-9 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative font-body text-sm tracking-wide text-cream/90 transition-colors hover:text-ember-light"
            >
              {item.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-ember-light transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-full border border-ember-light/60 px-5 py-2 font-body text-sm text-cream transition-all hover:border-ember-light hover:bg-ember-light hover:text-ink"
          >
            ご相談する
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`h-px w-6 bg-cream transition-transform duration-300 ${
              open ? "translate-y-[3px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-6 bg-cream transition-transform duration-300 ${
              open ? "-translate-y-[3px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden border-t border-ember-glow/15 bg-canvas transition-all duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-1 px-6 py-4">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline justify-between border-b border-ember-glow/10 py-3 font-body text-base text-cream/90"
            >
              <span>{item.label}</span>
              <span className="font-display text-xs text-ember-glow/60">{item.jp}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
