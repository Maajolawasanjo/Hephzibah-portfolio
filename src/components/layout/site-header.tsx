"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { site } from "@/config/site";
import { siteNavigation } from "@/config/navigation";
import { ScrollControls } from "@/components/layout/scroll-controls";

/**
 * Editorial navigation on the light brand palette.
 * The menu remains an accessible disclosure rather than a focus-trapping modal.
 */
export function SiteHeader({ contactReady }: { contactReady: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const menuId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const contactHref = "/contact";
  const contactLabel = contactReady ? "Start a project" : "Let's talk";

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1280px)");
    const closeAtDesktop = () => {
      if (media.matches) setIsOpen(false);
    };
    media.addEventListener("change", closeAtDesktop);
    return () => media.removeEventListener("change", closeAtDesktop);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    menuRef.current?.querySelector<HTMLAnchorElement>("a[href]")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setIsOpen(false);
      toggleRef.current?.focus();
    };

    const onFocusIn = (event: FocusEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("focusin", onFocusIn);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [isOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 bg-brand-cream text-brand-burgundy"
    >
      <Container className="relative">
        <div className="flex min-h-[5.5rem] items-center justify-between gap-5 py-3 sm:min-h-24">
          <Link
            href="/"
            aria-label={site.brand + " — home"}
            className="group flex min-w-0 shrink-0 items-center gap-2.5 rounded-[var(--radius-control)]"
            onClick={() => setIsOpen(false)}
          >
            <Image src="/icon.svg" alt="" width={40} height={40} unoptimized className="h-8 w-8 shrink-0 sm:h-10 sm:w-10" />
            <div className="min-w-0">
            <span className="block font-sans text-[clamp(1.25rem,2vw,1.55rem)] font-semibold leading-none tracking-[-0.055em]">
              {site.brand}
            </span>
            <span className="mt-2 block text-[0.65rem] font-medium uppercase tracking-[0.16em] opacity-80">
              {site.name}
            </span>
            </div>
          </Link>

          <nav
            className="hidden min-w-0 items-center gap-4 xl:flex 2xl:gap-6"
            aria-label="Primary navigation"
          >
            {siteNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`motion-nav-link inline-flex min-h-11 items-center rounded-[var(--radius-control)] whitespace-nowrap text-sm font-medium transition-opacity hover:opacity-100 focus-visible:opacity-100 ${pathname === item.href ? "opacity-100 font-semibold" : "opacity-75"}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden xl:block">
            <Button href={contactHref} size="sm" className="!min-h-11 !px-5">
              {contactLabel} <span aria-hidden="true">↗</span>
            </Button>
          </div>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={isOpen}
            aria-controls={menuId}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setIsOpen((value) => !value)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[var(--radius-control)] border border-current/50 px-3 text-sm font-medium xl:hidden"
          >
            <span aria-hidden="true" className="text-lg leading-none">
              {isOpen ? "×" : "☰"}
            </span>
            <span>{isOpen ? "Close" : "Menu"}</span>
          </button>
        </div>

        <nav
          ref={menuRef}
          id={menuId}
          hidden={!isOpen}
          aria-label="Mobile navigation"
          className={
            isOpen
              ? "motion-menu-enter max-h-[calc(100dvh-5.5rem)] overflow-y-auto border-t border-current/20 pb-5 pt-3 xl:hidden"
              : "hidden"
          }
        >
          <ul className="flex flex-col">
            {siteNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`flex min-h-12 items-center justify-between gap-4 rounded-[var(--radius-control)] py-2 text-lg font-medium ${pathname === item.href ? "opacity-100 font-semibold" : "opacity-75"}`}
                >
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-current/20 pt-5">
            <Button
              href={contactHref}
              className="w-full"
              onClick={() => setIsOpen(false)}
            >
              {contactLabel} <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </nav>
      </Container>
      <ScrollControls />
    </header>
  );
}
