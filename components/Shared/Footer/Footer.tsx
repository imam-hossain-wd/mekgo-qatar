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
    RiTimeLine,
    RiShieldCheckFill,
    RiHeartFill,
    RiExternalLinkLine,
    RiToolsLine,
} from "@remixicon/react";
import { SiteConfig } from "@/config/siteConfig";

/* ---------- Data ---------- */

const serviceLinks = [
    { name: "Battery Replacement", href: "/services/battery-replacement" },
    { name: "Engine Diagnostics", href: "/services/engine-diagnostics" },
    { name: "Oil & Fluid Service", href: "/services/oil-service" },
    { name: "Tire & Wheel Service", href: "/services/tire-service" },
    { name: "Lockout Assistance", href: "/services/lockout-assistance" },
    { name: "Electrical Repairs", href: "/services/electrical-repairs" },
];

// Show first 8 areas in footer (full list on /area-we-serve)
const footerAreas = SiteConfig.serviceAreas.slice(0, 8);

const companyLinks = SiteConfig.footerhrefs;

const socialIcons = SiteConfig.socialLinks;

/* ---------- Component ---------- */

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative isolate overflow-hidden border-t border-border bg-card">
            {/* ---- Background layers ---- */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(ellipse_80%_100%_at_50%_0%,oklch(0.514_0.222_16.935/0.10),transparent_70%)]"
            />
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,oklch(0_0_0/0.03)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0_0_0/0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_60%)]"
            />

            {/* ============ EMERGENCY BANNER ============ */}
            <div className="border-b border-border bg-secondary/40">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3 text-center sm:text-left">
                        <span className="relative flex size-2.5 shrink-0">
                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                            <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
                        </span>
                        <p className="text-sm font-medium text-foreground">
                            Car emergency? We&apos;re{" "}
                            <span className="text-primary">online 24/7</span> — response in{" "}
                            {SiteConfig.responseTime}.
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Link
                            href={SiteConfig.numberCallLink}
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                        >
                            <RiPhoneLine className="size-3.5" />
                            Call now
                        </Link>
                        <Link
                            href={SiteConfig.whatsappCallLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
                        >
                            <RiWhatsappLine className="size-3.5 text-[#25D366]" />
                            WhatsApp
                        </Link>
                    </div>
                </div>
            </div>

            {/* ============ MAIN FOOTER GRID ============ */}
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
                    {/* ---- Brand column (wider) ---- */}
                    <div className="lg:col-span-4">
                        <Link href="/" className="inline-flex items-center gap-2.5">
                            <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                                <RiToolsLine className="size-5" />
                            </span>
                            <span className="text-lg font-semibold tracking-tight text-foreground">
                                {SiteConfig.brandName}
                            </span>
                        </Link>

                        <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
                            {SiteConfig.description}
                        </p>

                        {/* Quick trust badges */}
                        <div className="mt-6 flex flex-wrap gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground">
                                <RiShieldCheckFill className="size-3.5 text-primary" />
                                ASE-certified
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground">
                                <RiTimeLine className="size-3.5 text-primary" />
                                24/7 service
                            </span>
                        </div>

                        {/* Contact block */}
                        <ul className="mt-7 space-y-3">
                            <li>
                                <Link
                                    href={SiteConfig.numberCallLink}
                                    className="group flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/15">
                                        <RiPhoneLine className="size-4 text-primary" />
                                    </span>
                                    <span className="font-medium">
                                        {SiteConfig.displayNumber}
                                    </span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={`mailto:${SiteConfig.email}`}
                                    className="group flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/15">
                                        <RiMailLine className="size-4 text-primary" />
                                    </span>
                                    <span>{SiteConfig.email}</span>
                                </Link>
                            </li>
                            <li className="flex items-center gap-2.5 text-sm text-muted-foreground">
                                <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
                                    <RiMapPinLine className="size-4 text-primary" />
                                </span>
                                <span>
                                    {SiteConfig.city}, {SiteConfig.country}
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* ---- Services ---- */}
                    <nav aria-label="Services" className="lg:col-span-3">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                            Services
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                            {serviceLinks.map(({ name, href }) => (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
                                    >
                                        <RiArrowRightLine className="size-3.5 -translate-x-1 text-primary opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                                        <span className="-ml-4.5 transition-all group-hover:ml-0">
                                            {name}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <Link
                            href="/services"
                            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                        >
                            View all services
                            <RiArrowRightLine className="size-3.5" />
                        </Link>
                    </nav>

                    {/* ---- Service Areas ---- */}
                    <nav aria-label="Service areas" className="lg:col-span-3">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                            Service Areas
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                            {footerAreas.map(({ name, slug }) => (
                                <li key={slug}>
                                    <Link
                                        href={`/area-we-serve/${slug}`}
                                        className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
                                    >
                                        <RiArrowRightLine className="size-3.5 -translate-x-1 text-primary opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                                        <span className="-ml-4.5 transition-all group-hover:ml-0">
                                            {name}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <Link
                            href="/area-we-serve"
                            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                        >
                            View all {SiteConfig.serviceAreas.length} areas
                            <RiArrowRightLine className="size-3.5" />
                        </Link>
                    </nav>

                    {/* ---- Company ---- */}
                    <nav aria-label="Company" className="lg:col-span-2">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                            Company
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                            {companyLinks.map(({ title, href }) => (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
                                    >
                                        <RiArrowRightLine className="size-3.5 -translate-x-1 text-primary opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                                        <span className="-ml-4.5 transition-all group-hover:ml-0">
                                            {title}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        {/* Operating hours micro-block */}
                        <div className="mt-6 rounded-xl border border-border bg-background p-3">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                                Availability
                            </p>
                            <p className="mt-1.5 font-mono text-sm font-bold text-foreground">
                                24 / 7 / 365
                            </p>
                            <p className="mt-0.5 text-[11px] text-muted-foreground">
                                Including holidays
                            </p>
                        </div>
                    </nav>
                </div>
            </div>

            {/* ============ BOTTOM BAR ============ */}
            <div className="border-t border-border bg-secondary/30">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 py-6 sm:px-6 md:flex-row lg:px-8">
                    {/* Copyright */}
                    <p className="text-center text-xs text-muted-foreground md:text-left">
                        © {currentYear}{" "}
                        <Link
                            href="/"
                            className="font-medium text-foreground hover:text-primary"
                        >
                            {SiteConfig.brandName}
                        </Link>
                        . All rights reserved. · Founded {SiteConfig.founded}
                    </p>

                    {/* Social links */}
                    <div className="flex items-center gap-2">
                        {socialIcons.map(({ name, icon: Icon, href }) => (
                            <Link
                                key={name}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={name}
                                className="flex size-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-all hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                            >
                                <Icon className="size-4" />
                            </Link>
                        ))}
                    </div>

                    {/* Back to top + credit */}
                    <div className="flex items-center gap-4">
                        <span className="hidden items-center gap-1 text-xs text-muted-foreground sm:inline-flex">
                            Built by{" "}
                            <span className="font-medium text-foreground">
                                {SiteConfig.authorName}
                            </span>
                        </span>
                        <BackToTopButton />
                    </div>
                </div>
            </div>
        </footer>
    );
}

/* ---------- Back to top (client) ---------- */
// Note: This component uses onClick → must be a client component.
// For simplicity, we use a plain anchor that scrolls to top via href="#top".
function BackToTopButton() {
    return (
        <a
            href="#top"
            aria-label="Back to top"
            className="flex size-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-all hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
        >
            <RiArrowUpLine className="size-4" />
        </a>
    );
}