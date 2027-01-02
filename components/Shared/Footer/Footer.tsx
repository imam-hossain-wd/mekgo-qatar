import Link from "next/link";
import {
    RiFacebookCircleFill,
    RiInstagramFill,
    RiPinterestFill,
    RiTwitterXFill,
    RiYoutubeFill,
    RiMailLine,
    RiPhoneLine,
    RiMapPinLine,
    RiWhatsappLine,
    RiArrowRightLine,
    RiArrowUpLine,
    RiTimeFill,
    RiShieldCheckFill,
    RiToolsFill,
    RiCheckDoubleLine,
    RiFlashlightFill,
    RiTimerFill,
} from "@remixicon/react";
import { SiteConfig } from "@/config/siteConfig";
import { services } from "@/data/services/services";

/* ============================================================
   FOOTER
   ============================================================ */
export function Footer() {
    const currentYear = new Date().getFullYear();

    /* ---- Services (all, dynamic) ---- */
    const serviceLinks = services.map((s) => ({
        name: s.name,
        href: `/services/${s.slug}`,
    }));

    /* ---- Service areas (all, dynamic) ---- */
    const areaLinks = SiteConfig.serviceAreas.map(({ name, slug }) => ({
        name,
        href: `/area-we-serve/${slug}`,
    }));

    /* ---- Company links ---- */
    const companyLinks = SiteConfig.footerhrefs;

    /* ---- Social links ---- */
    const socialIcons = SiteConfig.socialLinks;

    return (
        <footer className="relative isolate overflow-hidden bg-zinc-950 text-white">
            {/* ============================================================
                BACKGROUND LAYERS
            ============================================================ */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
                {/* Top radial glow */}
                <div className="absolute left-1/2 top-[-10%] h-[500px] w-[1100px] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]" />
                {/* Bottom-left glow */}
                <div className="absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full bg-primary/10 blur-[130px]" />
                {/* Bottom-right glow */}
                <div className="absolute -bottom-40 -right-32 h-[450px] w-[450px] rounded-full bg-primary/10 blur-[130px]" />
            </div>

            {/* Grid pattern */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
                style={{
                    backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
                    backgroundSize: "56px 56px",
                    maskImage:
                        "radial-gradient(ellipse 75% 65% at 50% 30%, black 20%, transparent 80%)",
                    WebkitMaskImage:
                        "radial-gradient(ellipse 75% 65% at 50% 30%, black 20%, transparent 80%)",
                }}
            />


            {/* ============================================================
                MAIN FOOTER GRID
            ============================================================ */}
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
                    {/* ---------- Brand column (wider) ---------- */}
                    <div className="lg:col-span-3">
                        <Link
                            href="/"
                            className="group inline-flex items-center gap-2.5"
                        >
                            <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-transform group-hover:scale-105">
                                <RiToolsFill className="size-5" />
                            </span>
                            <span className="text-lg font-semibold tracking-tight text-white">
                                {SiteConfig.brandName}
                            </span>
                        </Link>

                        <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
                            {SiteConfig.description}
                        </p>

                        {/* Trust badges */}
                        <div className="mt-6 flex flex-wrap gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur-md">
                                <RiShieldCheckFill className="size-3.5 text-primary" />
                                ASE-certified
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur-md">
                                <RiTimeFill className="size-3.5 text-primary" />
                                24/7 service
                            </span>
                        </div>

                        {/* Contact block */}
                        <ul className="mt-7 space-y-3">
                            <li>
                                <Link
                                    href={SiteConfig.numberCallLink}
                                    className="group flex items-center gap-2.5 text-sm text-white/70 transition-colors hover:text-white"
                                >
                                    <span className="flex size-8 items-center justify-center rounded-lg bg-primary/15 transition-colors group-hover:bg-primary/25">
                                        <RiPhoneLine className="size-4 text-primary" />
                                    </span>
                                    <span className="font-medium text-white">
                                        {SiteConfig.displayNumber}
                                    </span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={`mailto:${SiteConfig.email}`}
                                    className="group flex items-center gap-2.5 text-sm text-white/70 transition-colors hover:text-white"
                                >
                                    <span className="flex size-8 items-center justify-center rounded-lg bg-primary/15 transition-colors group-hover:bg-primary/25">
                                        <RiMailLine className="size-4 text-primary" />
                                    </span>
                                    <span>{SiteConfig.email}</span>
                                </Link>
                            </li>
                            <li className="flex items-center gap-2.5 text-sm text-white/70">
                                <span className="flex size-8 items-center justify-center rounded-lg bg-primary/15">
                                    <RiMapPinLine className="size-4 text-primary" />
                                </span>
                                <span>
                                    {SiteConfig.city}, {SiteConfig.country}
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* ---------- Services (all) ---------- */}
                    <nav aria-label="Services" className="lg:col-span-3">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                            Services
                        </h3>
                        <div className="mt-4 h-px w-8 bg-primary/60" />
                        <ul className="mt-4 space-y-2.5">
                            {serviceLinks.map(({ name, href }) => (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        className="group inline-flex items-center gap-1 text-sm text-white/60 transition-colors hover:text-primary"
                                    >
                                        <RiArrowRightLine className="size-3.5 -translate-x-1 text-primary opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                                        <span className="-ml-4.5 transition-all group-hover:ml-0">
                                            {name}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* ---------- Service Areas (all) ---------- */}
                    <nav aria-label="Service areas" className="lg:col-span-3">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                            Service Areas
                        </h3>
                        <div className="mt-4 h-px w-8 bg-primary/60" />
                        <ul className="mt-4 space-y-2.5">
                            {areaLinks.map(({ name, href }) => (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        className="group inline-flex items-center gap-1 text-sm text-white/60 transition-colors hover:text-primary"
                                    >
                                        <RiArrowRightLine className="size-3.5 -translate-x-1 text-primary opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                                        <span className="-ml-4.5 transition-all group-hover:ml-0">
                                            {name}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* ---------- Company + Hours ---------- */}
                    <nav aria-label="Company" className="lg:col-span-3">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                            Company
                        </h3>
                        <div className="mt-4 h-px w-8 bg-primary/60" />
                        <ul className="mt-4 space-y-2.5">
                            {companyLinks.map(({ title, href }) => (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        className="group inline-flex items-center gap-1 text-sm text-white/60 transition-colors hover:text-primary"
                                    >
                                        <RiArrowRightLine className="size-3.5 -translate-x-1 text-primary opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                                        <span className="-ml-4.5 transition-all group-hover:ml-0">
                                            {title}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        {/* Operating hours — Sat to Fri, 24 Hours */}
                        {/* Operating hours — Sat to Fri, 24 Hours */}
                        <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                            <div className="flex items-center gap-2">
                                <RiTimerFill className="size-4 text-primary" />
                                <p className="text-[11px] font-bold uppercase tracking-wider text-white/80">
                                    Operating Hours
                                </p>
                            </div>

                            <ul className="mt-3 space-y-1.5">
                                {[
                                    { day: "Sat", hours: "24 Hours" },
                                    { day: "Sun", hours: "24 Hours" },
                                    { day: "Mon", hours: "24 Hours" },
                                    { day: "Tue", hours: "24 Hours" },
                                    { day: "Wed", hours: "24 Hours" },
                                    { day: "Thu", hours: "24 Hours" },
                                    { day: "Fri", hours: "24 Hours" },
                                ].map(({ day, hours }) => (
                                    <li
                                        key={day}
                                        className="flex items-center justify-between text-xs"
                                    >
                                        <span className="font-medium text-white/60">{day}</span>
                                        <span className="font-mono text-[11px] font-semibold text-primary">
                                            {hours}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-3 border-t border-white/10 pt-3">
                                <p className="text-[11px] text-white/50">
                                    Open 7 days a week · Including holidays
                                </p>
                            </div>
                        </div>
                    </nav>
                </div>
            </div>

            {/* ============================================================
                BOTTOM BAR
            ============================================================ */}
            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 py-6 sm:px-6 md:flex-row lg:px-8">
                    {/* Copyright */}
                    <p className="text-center text-xs text-white/50 md:text-left">
                        © {currentYear}{" "}
                        <Link
                            href="/"
                            className="font-semibold text-white transition-colors hover:text-primary"
                        >
                            {SiteConfig.brandName}
                        </Link>
                        . All rights reserved. · Founded {SiteConfig.founded}
                    </p>

                    {/* Social icons */}
                    <div className="flex items-center gap-2">
                        {socialIcons.map(({ name, icon: Icon, href }) => (
                            <Link
                                key={name}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={name}
                                className="flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/60 backdrop-blur-md transition-all hover:border-primary/40 hover:bg-primary/15 hover:text-primary"
                            >
                                <Icon className="size-4" />
                            </Link>
                        ))}
                    </div>

                    {/* Back to top */}
                    <div className="flex items-center gap-4">
                        <span className="hidden items-center gap-1 text-xs text-white/50 sm:inline-flex">
                            Built by{" "}
                            <span className="font-medium text-white">
                                Soft Dazzle - 01624243747
                            </span>
                        </span>
                    </div>
                </div>
            </div>

            {/* Bottom red separator */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
            />
        </footer>
    );
}

