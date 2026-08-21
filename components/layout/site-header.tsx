"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Home, LayoutGrid, MessageCircle, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "HOME", icon: Home },
  { href: "/consult", label: "TALK", icon: MessageCircle },
  { href: "/quests", label: "QUEST", icon: LayoutGrid },
  { href: "/activity", label: "MY ACTIVITY", icon: Sparkles },
];

export function Brand() {
  return (
    <Link href="/" className="group inline-flex items-center gap-3" aria-label="KOMAQUEST ホーム">
      <span className="grid size-10 place-items-center rounded-[14px] bg-[var(--ink)] text-[var(--lime)] shadow-[0_8px_20px_rgba(7,31,27,0.16)] transition-transform group-hover:-rotate-3">
        <Compass className="size-5" strokeWidth={2.4} aria-hidden="true" />
      </span>
      <span className="font-display text-[17px] font-black tracking-[-0.04em] text-[var(--ink)]">
        KOMA<span className="text-[var(--teal-dark)]">QUEST</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)]/70 bg-[var(--paper)]/88 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Brand />
          <nav className="hidden items-center gap-1 md:flex" aria-label="メインナビゲーション">
            {navItems.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-extrabold tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]",
                    active ? "bg-[var(--ink)] text-white" : "text-[var(--muted)] hover:bg-white hover:text-[var(--ink)]",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/about"
            className="hidden text-xs font-bold text-[var(--muted)] hover:text-[var(--ink)] sm:block"
          >
            KOMAQUESTとは
          </Link>
        </div>
      </header>

      <nav
        className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-4 rounded-[22px] border border-white/20 bg-[var(--ink)]/95 p-1.5 shadow-2xl backdrop-blur-xl md:hidden"
        aria-label="モバイルナビゲーション"
      >
        {navItems.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-h-14 flex-col items-center justify-center gap-1 rounded-[16px] text-[9px] font-bold tracking-wide transition-colors",
                active ? "bg-[var(--lime)] text-[var(--ink)]" : "text-white/60 hover:text-white",
              )}
              aria-current={active ? "page" : undefined}
            >
              <Icon className="size-4" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
