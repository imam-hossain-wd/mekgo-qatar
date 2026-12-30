import type { Metadata } from "next";
import Link from "next/link";
import {
    RiArrowRightLine,
    RiPhoneLine,
    RiWhatsappLine,
    RiMapPinLine,
    RiTimeLine,
    RiShieldCheckFill,
    RiCheckDoubleLine,
    RiFlashlightFill,
    RiSearchLine,
    RiNavigationLine,
    RiToolsLine,
    RiCustomerService2Fill,
    RiTruckLine,
    RiStarFill,
    RiDoubleQuotesL,
} from "@remixicon/react";
import { SiteConfig } from "@/config/siteConfig";


const highlights = [
    {
        icon: RiTimeLine,
        title: "Rapid dispatch",
        value: SiteConfig.responseTime,
        description: "Average arrival time across most service areas.",
    },
    {
        icon: RiMapPinLine,
        title: "Neighborhoods covered",
        value: `${SiteConfig.serviceAreas.length}+`,
        description: `Across ${SiteConfig.city} and surrounding districts.`,
    },
    {
        icon: RiTruckLine,
        title: "Fully mobile fleet",
        value: "100% on-site",
        description: "We bring the garage — tools, parts, diagnostics.",
    },
];

const coverageReasons = [
    {
        icon: RiNavigationLine,
        title: "Local dispatch routing",
        description:
            "Our dispatcher assigns the nearest available mechanic to your exact location — not a random garage.",
    },
    {
        icon: RiShieldCheckFill,
        title: "Same standards everywhere",
        description:
            "ASE-certified mechanics, genuine OEM-grade parts, and upfront pricing in every neighborhood we serve.",
    },
    {
        icon: RiCheckDoubleLine,
        title: "90% fixed on the spot",
        description:
            "Most repairs are completed during the same visit — no tow truck, no waiting days.",
    },
    {
        icon: RiCustomerService2Fill,
        title: "24/7 availability",
        description:
            "Every area we serve gets full 24/7/365 coverage — including weekends and holidays.",
    },
];

const testimonials = [
    {
        name: "Ahmed K.",
        area: "Qatar Sports City",
        text: "Battery died in the parking lot. Called Mekgo, mechanic arrived in 12 minutes and replaced it on the spot.",
    },
    {
        name: "Sarah M.",
        area: "Arabian Ranches",
        text: "Transparent pricing, no upsell, fixed my alternator in my driveway. Saved me a tow truck and two days.",
    },
    {
        name: "Omar T.",
        area: "DAMAC Hills",
        text: "Engine warning light on a Friday night. They came out immediately, diagnosed and fixed it. Genuine parts, fair price.",
    },
];

/* ============================================================
   PAGE
   ============================================================ */

export default function AreaWeServePage() {
    const areas = SiteConfig.serviceAreas;

    return (
        <main className="relative isolate">
            {/* ================= HERO ================= */}
            <section className="relative isolate overflow-hidden border-b border-border">
                {/* Background layers */}
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,oklch(0.514_0.222_16.935/0.14),transparent_60%)]"
                />
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,oklch(0_0_0/0.03)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0_0_0/0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent_80%)]"
                />

                <div className="mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 lg:px-8 lg:pt-28 lg:pb-24">
                    <div className="mx-auto max-w-3xl text-center">
                        {/* Eyebrow */}
                        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-xs font-medium tracking-wide text-primary">
                            <span className="relative flex size-2">
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                                <span className="relative inline-flex size-2 rounded-full bg-primary" />
                            </span>
                            Serving {areas.length}+ neighborhoods · {SiteConfig.city}
                        </div>

                        {/* H1 */}
                        <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.05]">
                            Mobile car repair across{" "}
                            <span className="text-primary">{SiteConfig.city}</span>
                        </h1>

                        {/* Subhead */}
                        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                            Wherever your car breaks down, we&apos;re already nearby.{" "}
                            {SiteConfig.brandName} dispatches a certified mechanic to{" "}
                            <strong className="font-medium text-foreground">
                                {areas.length}+ neighborhoods
                            </strong>{" "}
                            in {SiteConfig.responseTime}.
                        </p>

                        {/* CTAs */}
                        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                            <Link
                                href={SiteConfig.numberCallLink}
                                className="group inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
                            >
                                <RiPhoneLine className="size-4.5" />
                                Check my area
                                <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                            <Link
                                href={SiteConfig.whatsappCallLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-background px-6 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                            >
                                <RiWhatsappLine className="size-4.5 text-[#25D366]" />
                                WhatsApp us
                            </Link>
                        </div>

                        {/* Trust line */}
                        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
                            <span className="inline-flex items-center gap-1.5">
                                <RiCheckDoubleLine className="size-3.5 text-primary" />
                                24/7 dispatch
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <RiCheckDoubleLine className="size-3.5 text-primary" />
                                No appointment needed
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <RiCheckDoubleLine className="size-3.5 text-primary" />
                                Upfront pricing
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= HIGHLIGHTS ================= */}
            <section className="border-b border-border bg-secondary/30">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="grid gap-8 md:grid-cols-3">
                        {highlights.map(({ icon: Icon, title, value, description }) => (
                            <div
                                key={title}
                                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5"
                            >
                                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                                    <Icon className="size-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                        {title}
                                    </p>
                                    <p className="mt-1 font-mono text-lg font-bold text-foreground">
                                        {value}
                                    </p>
                                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                        {description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= AREAS GRID ================= */}
            <section id="areas" className="relative py-20 sm:py-28">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                            Coverage map
                        </p>
                        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Find your neighborhood
                        </h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            Click your area to see local response times, services, and
                            what drivers nearby say about us.
                        </p>
                    </div>

                    {/* Search hint — visual cue (optional input in future) */}
                    <div className="mx-auto mt-10 max-w-xl">
                        <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 shadow-sm">
                            <RiSearchLine className="size-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">
                                Browse {areas.length} service areas below ↓
                            </span>
                        </div>
                    </div>

                    {/* Area cards grid */}
                    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {areas.map(({ name, slug }, index) => (
                            <Link
                                key={slug}
                                href={`/area-we-serve/${slug}`}
                                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
                            >
                                {/* Number badge */}
                                <span className="absolute top-4 right-4 font-mono text-[11px] font-semibold text-muted-foreground/50">
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                <div className="flex items-start gap-3">
                                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/15">
                                        <RiMapPinLine className="size-5 text-primary" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h3 className="truncate text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                                            {name}
                                        </h3>
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            Mobile service · {SiteConfig.responseTime}
                                        </p>
                                    </div>
                                </div>

                                {/* Footer row */}
                                <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                                    <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                                        <RiTimeLine className="size-3.5" />
                                        Available 24/7
                                    </span>
                                    <RiArrowRightLine className="size-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Not-see-your-area prompt */}
                    <div className="mt-12 rounded-2xl border border-primary/20 bg-primary/5 p-6 text-center sm:p-8">
                        <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-primary/10">
                            <RiNavigationLine className="size-6 text-primary" />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold text-foreground">
                            Don&apos;t see your area?
                        </h3>
                        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                            We often cover neighborhoods not listed here. Call us with your
                            exact location — if you&apos;re within range, we&apos;ll
                            dispatch immediately.
                        </p>
                        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                            <Link
                                href={SiteConfig.numberCallLink}
                                className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-colors hover:bg-primary/90"
                            >
                                <RiPhoneLine className="size-4" />
                                Call to confirm
                            </Link>
                            <Link
                                href={SiteConfig.whatsappCallLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-background px-4 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                            >
                                <RiWhatsappLine className="size-4 text-[#25D366]" />
                                WhatsApp
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= COVERAGE STANDARDS ================= */}
            <section className="relative overflow-hidden bg-secondary/30 py-20 sm:py-28">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                            Same standard everywhere
                        </p>
                        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Every neighborhood gets the full experience
                        </h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            No &ldquo;premium&rdquo; zones, no &ldquo;core area&rdquo;
                            surcharges. Every driver gets the same fast, honest service.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-5 sm:grid-cols-2">
                        {coverageReasons.map(({ icon: Icon, title, description }) => (
                            <div
                                key={title}
                                className="rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
                            >
                                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">
                                    <Icon className="size-5 text-primary" />
                                </div>
                                <h3 className="mt-4 text-base font-semibold text-foreground">
                                    {title}
                                </h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= LOCAL TESTIMONIALS ================= */}
            <section className="relative py-20 sm:py-28">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                            Local voices
                        </p>
                        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Trusted across {SiteConfig.city}
                        </h2>
                        <div className="mt-4 flex items-center justify-center gap-2">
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
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-3">
                        {testimonials.map(({ name, area, text }) => (
                            <figure
                                key={name}
                                className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm"
                            >
                                <RiDoubleQuotesL className="size-7 text-primary/30" />
                                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground">
                                    {text}
                                </blockquote>
                                <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                                    <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                                        {name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-foreground">
                                            {name}
                                        </p>
                                        <p className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                                            <RiMapPinLine className="size-3 text-primary" />
                                            {area}
                                        </p>
                                    </div>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= FINAL CTA ================= */}
            <section className="relative overflow-hidden py-20 sm:py-28">
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,oklch(0.514_0.222_16.935/0.12),transparent_70%)]"
                />
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-card p-8 text-center shadow-2xl shadow-primary/10 sm:p-12">
                        <div
                            aria-hidden
                            className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-primary/10 blur-3xl"
                        />
                        <div className="relative">
                            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary/10">
                                <RiFlashlightFill className="size-7 text-primary" />
                            </div>
                            <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                                Broke down in {SiteConfig.city}?
                            </h2>
                            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
                                One call puts a certified mechanic at your location in as
                                little as{" "}
                                <strong className="font-medium text-foreground">
                                    10 minutes
                                </strong>
                                . Anywhere we serve, any time of day.
                            </p>
                            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                                <Link
                                    href={SiteConfig.numberCallLink}
                                    className="group inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
                                >
                                    <RiPhoneLine className="size-4.5" />
                                    Call {SiteConfig.displayNumber}
                                    <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
                                </Link>
                                <Link
                                    href={SiteConfig.whatsappCallLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-background px-7 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                                >
                                    <RiWhatsappLine className="size-4.5 text-[#25D366]" />
                                    WhatsApp
                                </Link>
                            </div>
                            <p className="mt-6 text-xs text-muted-foreground">
                                Available 24/7 · No appointment needed · Transparent pricing
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}