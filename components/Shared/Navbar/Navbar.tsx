"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
    RiMenuLine,
    RiCloseLine,
    RiToolsLine,
    RiPhoneLine,
    RiWhatsappLine,
    RiArrowRightLine,
    RiMapPinLine,
    RiMailLine,
    RiTimeLine,
    RiShieldCheckFill,
} from "@remixicon/react";
import { SiteConfig } from "@/config/siteConfig";

export function Navbar() {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    /* ---- Scroll awareness ---- */
    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    /* ---- Lock body scroll when drawer open ---- */
    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    /* ---- Close drawer on route change ---- */
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    /* ---- ESC to close ---- */
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname.startsWith(href);

    return (
        <>
            <header
                className={[
                    "fixed inset-x-0 top-0 z-50 transition-all duration-300",
                    isScrolled
                        ? "border-b border-border/60 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70"
                        : "border-b border-transparent bg-background/0",
                ].join(" ")}
            >
                <nav
                    aria-label="Main"
                    className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-18 lg:px-8"
                >
                    {/* ============ BRAND ============ */}
                    <Link
                        href="/"
                        className="group inline-flex shrink-0 items-center gap-2.5"
                        aria-label={`${SiteConfig.brandName} — Home`}
                    >
                        <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/25 transition-transform group-hover:scale-105 lg:size-10">
                            <RiToolsLine className="size-5" />
                        </span>
                        <span className="text-base font-semibold tracking-tight text-foreground lg:text-lg">
                            {SiteConfig.brandName}
                        </span>
                    </Link>

                    {/* ============ DESKTOP NAV ============ */}
                    <ul className="hidden items-center gap-1 lg:flex">
                        {SiteConfig.navItems.map(({ name, href }) => {
                            const active = isActive(href);
                            return (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        aria-current={active ? "page" : undefined}
                                        className={[
                                            "relative inline-flex items-center rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                                            active
                                                ? "text-primary"
                                                : "text-muted-foreground hover:text-foreground",
                                        ].join(" ")}
                                    >
                                        {name}
                                        {/* Active underline */}
                                        <span
                                            className={[
                                                "absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left rounded-full bg-primary transition-transform duration-300",
                                                active ? "scale-x-100" : "scale-x-0",
                                            ].join(" ")}
                                        />
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    {/* ============ RIGHT ACTIONS ============ */}
                    <div className="flex items-center gap-2">
                        {/* Desktop call CTA */}
                        <Link
                            href={SiteConfig.numberCallLink}
                            className="group hidden items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 sm:inline-flex"
                        >
                            <RiPhoneLine className="size-4" />
                            <span className="hidden md:inline">Call now</span>
                            <span className="md:hidden">Call</span>
                            <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
                        </Link>

                        {/* Mobile menu button */}
                        <button
                            type="button"
                            onClick={() => setIsOpen(true)}
                            aria-label="Open menu"
                            aria-expanded={isOpen}
                            aria-controls="mobile-menu"
                            className="flex size-10 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:bg-secondary lg:hidden"
                        >
                            <RiMenuLine className="size-5" />
                        </button>
                    </div>
                </nav>
            </header>

            {/* ============ MOBILE DRAWER ============ */}
            {/* Backdrop */}
            <div
                onClick={() => setIsOpen(false)}
                aria-hidden
                className={[
                    "fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
                    isOpen
                        ? "pointer-events-auto opacity-100"
                        : "pointer-events-none opacity-0",
                ].join(" ")}
            />

            {/* Panel */}
            <aside
                id="mobile-menu"
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation"
                className={[
                    "fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-background shadow-2xl transition-transform duration-300 ease-out lg:hidden",
                    isOpen ? "translate-x-0" : "translate-x-full",
                ].join(" ")}
            >
                {/* Drawer header */}
                <div className="flex h-16 items-center justify-between border-b border-border px-4">
                    <Link
                        href="/"
                        onClick={() => setIsOpen(false)}
                        className="inline-flex items-center gap-2.5"
                    >
                        <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                            <RiToolsLine className="size-5" />
                        </span>
                        <span className="text-base font-semibold tracking-tight text-foreground">
                            {SiteConfig.brandName}
                        </span>
                    </Link>
                    <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        aria-label="Close menu"
                        className="flex size-10 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:bg-secondary"
                    >
                        <RiCloseLine className="size-5" />
                    </button>
                </div>

                {/* Drawer body */}
                <div className="flex-1 overflow-y-auto px-4 py-5">
                    {/* Nav links */}
                    <ul className="space-y-1">
                        {SiteConfig.navItems.map(({ name, href }, i) => {
                            const active = isActive(href);
                            return (
                                <li
                                    key={href}
                                    style={{
                                        animationDelay: isOpen
                                            ? `${i * 40}ms`
                                            : "0ms",
                                    }}
                                    className={
                                        isOpen
                                            ? "animate-in fade-in slide-in-from-right-4 duration-300 fill-mode-both"
                                            : ""
                                    }
                                >
                                    <Link
                                        href={href}
                                        onClick={() => setIsOpen(false)}
                                        aria-current={active ? "page" : undefined}
                                        className={[
                                            "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                                            active
                                                ? "bg-primary/10 text-primary"
                                                : "text-foreground hover:bg-secondary",
                                        ].join(" ")}
                                    >
                                        {name}
                                        <RiArrowRightLine className="size-4 opacity-50" />
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Divider */}
                    <div className="my-6 h-px bg-border" />

                    {/* Contact quick-actions */}
                    <div className="space-y-2">
                        <Link
                            href={SiteConfig.numberCallLink}
                            onClick={() => setIsOpen(false)}
                            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25"
                        >
                            <RiPhoneLine className="size-4.5" />
                            Call {SiteConfig.displayNumber}
                        </Link>
                        <Link
                            href={SiteConfig.whatsappCallLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsOpen(false)}
                            className="flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-background text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                        >
                            <RiWhatsappLine className="size-4.5 text-[#25D366]" />
                            WhatsApp us
                        </Link>
                    </div>

                    {/* Info block */}
                    <div className="mt-6 space-y-3 rounded-2xl border border-border bg-secondary/40 p-4">
                        <div className="flex items-start gap-3">
                            <RiTimeLine className="mt-0.5 size-4 shrink-0 text-primary" />
                            <div>
                                <p className="text-xs font-semibold text-foreground">
                                    24/7 Emergency Dispatch
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Response in {SiteConfig.responseTime}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <RiMapPinLine className="mt-0.5 size-4 shrink-0 text-primary" />
                            <div>
                                <p className="text-xs font-semibold text-foreground">
                                    {SiteConfig.city}, {SiteConfig.country}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {SiteConfig.serviceAreas.length}+ areas served
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <RiMailLine className="mt-0.5 size-4 shrink-0 text-primary" />
                            <p className="text-xs text-muted-foreground break-all">
                                {SiteConfig.email}
                            </p>
                        </div>
                        <div className="flex items-start gap-3">
                            <RiShieldCheckFill className="mt-0.5 size-4 shrink-0 text-primary" />
                            <p className="text-xs text-muted-foreground">
                                ASE-certified · Genuine parts · Warranty included
                            </p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* ============ MOBILE STICKY BOTTOM BAR ============ */}
            {/* Only visible on mobile when drawer is closed */}
            <div
                className={[
                    "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/90 backdrop-blur-xl transition-transform duration-300 sm:hidden",
                    isOpen ? "translate-y-full" : "translate-y-0",
                ].join(" ")}
            >
                <div className="grid grid-cols-2 gap-2 px-4 py-3">
                    <Link
                        href={SiteConfig.numberCallLink}
                        className="flex h-11 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25"
                    >
                        <RiPhoneLine className="size-4" />
                        Call now
                    </Link>
                    <Link
                        href={SiteConfig.whatsappCallLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background text-sm font-semibold text-foreground"
                    >
                        <RiWhatsappLine className="size-4 text-[#25D366]" />
                        WhatsApp
                    </Link>
                </div>
            </div>
        </>
    );
}