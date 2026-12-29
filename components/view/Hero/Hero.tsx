import Link from "next/link";
import {
    RiArrowRightLine,
    RiPhoneLine,
    RiWhatsappLine,
    RiShieldCheckFill,
    RiTimeLine,
    RiStarFill,
    RiMapPinLine,
    RiToolsLine,
    RiBatteryChargeLine,
    RiCheckDoubleLine,
    RiFlashlightFill,
} from "@remixicon/react";
import { SiteConfig } from "@/config/siteConfig";


const trustPillars = [
    { icon: RiTimeLine, label: "10–30 min response" },
    { icon: RiShieldCheckFill, label: "ASE-certified mechanics" },
    { icon: RiCheckDoubleLine, label: "100% transparent pricing" },
    { icon: RiToolsLine, label: "All makes & models" },
];

const quickStats = [
    { value: "24/7", label: "Emergency dispatch" },
    { value: "90%", label: "Fixed onsite" },
    { value: "10+", label: "Years certified" },
];

export function Hero() {
    return (
        <section className="relative isolate overflow-hidden bg-background">
            {/* Atmospheric background */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,oklch(0.514_0.222_16.935/0.14),transparent_60%),radial-gradient(ellipse_60%_50%_at_90%_90%,oklch(0.514_0.222_16.935/0.08),transparent_55%)]"
            />
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,oklch(0_0_0/0.035)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0_0_0/0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent_80%)]"
            />

            <div className="mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 lg:px-8 lg:pt-28 lg:pb-24">
                <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
                    {/* ===== LEFT: Content ===== */}
                    <div className="max-w-2xl">
                        {/* Live badge */}
                        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-xs font-medium tracking-wide text-primary">
                            <span className="relative flex size-2">
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                                <span className="relative inline-flex size-2 rounded-full bg-primary" />
                            </span>
                            24/7 Doorstep Service · {SiteConfig.location}, {SiteConfig.country}
                        </div>

                        {/* H1 */}
                        <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.75rem] lg:leading-[1.04]">
                            Car trouble?{" "}
                            <span className="relative whitespace-nowrap text-primary">
                                We come to you
                                <svg
                                    aria-hidden
                                    viewBox="0 0 300 12"
                                    className="absolute -bottom-2 left-0 h-3 w-full text-primary/40"
                                    preserveAspectRatio="none"
                                >
                                    <path
                                        d="M2 9C60 3 140 2 298 7"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                        fill="none"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </span>{" "}
                            — fast.
                        </h1>

                        {/* Subheading */}
                        <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                            Certified mobile mechanics delivering{" "}
                            <strong className="font-medium text-foreground">
                                on-site diagnostics, battery replacement, and full repairs
                            </strong>{" "}
                            across {SiteConfig.city}. In{" "}
                            <strong className="font-medium text-foreground">
                                {SiteConfig.responseTime}
                            </strong>
                            , with upfront pricing you can trust.
                        </p>

                        {/* CTAs */}
                        <div className="mt-9 flex flex-wrap items-center gap-3">
                            <Link
                                href={SiteConfig.numberCallLink}
                                className="group inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                            >
                                <RiPhoneLine className="size-4.5" />
                                Call for dispatch
                                <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
                            </Link>

                            <Link
                                href={SiteConfig.whatsappCallLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-background px-6 text-sm font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                            >
                                <RiWhatsappLine className="size-4.5 text-[#25D366]" />
                                WhatsApp us
                            </Link>

                            <Link
                                href="/services"
                                className="inline-flex h-12 items-center gap-1.5 px-2 text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                            >
                                Browse services
                                <RiArrowRightLine className="size-4" />
                            </Link>
                        </div>

                        {/* Trust pillars */}
                        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 sm:max-w-lg">
                            {trustPillars.map(({ icon: Icon, label }) => (
                                <li
                                    key={label}
                                    className="flex items-center gap-2 text-sm text-muted-foreground"
                                >
                                    <Icon className="size-4.5 shrink-0 text-primary" />
                                    {label}
                                </li>
                            ))}
                        </ul>

                        {/* Social proof */}
                        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6">
                            <div className="flex items-center gap-1.5">
                                <div className="flex items-center gap-0.5 text-primary">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <RiStarFill key={i} className="size-4" />
                                    ))}
                                </div>
                                <span className="text-sm font-semibold text-foreground">
                                    4.9
                                </span>
                                <span className="text-sm text-muted-foreground">
                                    · 1,200+ repairs
                                </span>
                            </div>
                            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                <RiMapPinLine className="size-4 text-primary" />
                                Serving {SiteConfig.serviceAreas.length}+ neighborhoods
                            </div>
                        </div>
                    </div>

                    {/* ===== RIGHT: Live Dispatch Board ===== */}
                    <div className="relative">
                        <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-black/5">
                            {/* Card header */}
                            <div className="flex items-center justify-between border-b border-border bg-secondary/50 px-6 py-4">
                                <div className="flex items-center gap-2">
                                    <span className="size-2.5 rounded-full bg-primary" />
                                    <span className="text-sm font-semibold text-foreground">
                                        Live Dispatch Board
                                    </span>
                                </div>
                                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                                    Active now
                                </span>
                            </div>

                            {/* Card body */}
                            <div className="space-y-5 p-6">
                                <div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-medium text-foreground">
                                            Next available mechanic
                                        </span>
                                        <span className="font-mono text-xs text-muted-foreground">
                                            ETA ~12 min
                                        </span>
                                    </div>
                                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-secondary">
                                        <div className="h-full w-3/4 rounded-full bg-primary" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { icon: RiBatteryChargeLine, label: "Battery replacement" },
                                        { icon: RiToolsLine, label: "Diagnostics & repair" },
                                    ].map(({ icon: Icon, label }) => (
                                        <div
                                            key={label}
                                            className="rounded-xl border border-border bg-background p-3 transition-colors hover:border-primary/40"
                                        >
                                            <Icon className="size-5 text-primary" />
                                            <p className="mt-2 text-xs font-medium text-foreground">
                                                {label}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <div className="grid grid-cols-3 gap-2 border-t border-border pt-5">
                                    {quickStats.map(({ value, label }) => (
                                        <div key={label} className="text-center">
                                            <p className="font-mono text-xl font-bold text-foreground">
                                                {value}
                                            </p>
                                            <p className="mt-0.5 text-[11px] leading-tight text-muted-foreground">
                                                {label}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Floating badges */}
                        <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-xl sm:block lg:-left-8">
                            <div className="flex items-center gap-3">
                                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                                    <RiShieldCheckFill className="size-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-foreground">
                                        Genuine parts
                                    </p>
                                    <p className="text-[11px] text-muted-foreground">
                                        Warranty included
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute -top-5 -right-3 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-xl sm:block lg:-right-6">
                            <div className="flex items-center gap-2">
                                <span className="relative flex size-2.5">
                                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                                    <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
                                </span>
                                <p className="text-xs font-semibold text-foreground">
                                    5–15 min arrival
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}