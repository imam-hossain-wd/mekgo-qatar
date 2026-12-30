import type { Metadata } from "next";
import Link from "next/link";
import {
    RiArrowRightLine,
    RiArrowRightUpLine,
    RiPhoneLine,
    RiWhatsappLine,
    RiTimeFill,
    RiShieldCheckFill,
    RiFlashlightFill,
    RiSparklingFill,
    RiToolsLine,
    RiCheckDoubleLine,
    RiStarFill,
    RiCustomerService2Fill,
} from "@remixicon/react";
import { services } from "@/data/services/services";
import { SiteConfig } from "@/config/siteConfig";
import { ServiceCard } from "@/components/Shared/Card/ServiceCard";
import { ServiceHero } from "./ServiceHero";



const heroChips = [
    { icon: RiTimeFill, label: `${SiteConfig.responseTime} response` },
    { icon: RiShieldCheckFill, label: "Genuine parts" },
    { icon: RiFlashlightFill, label: "On-site repair" },
    { icon: RiCheckDoubleLine, label: "Warranty included" },
];

/* ============================================================
   PAGE
   ============================================================ */
export default function ServicesPage() {
    const total = services.length;

    return (
        <main className="relative isolate">
            {/* ================= HERO ================= */}
    <ServiceHero />

            {/* ================= SERVICES GRID ================= */}
            <section id="all-services" className="relative py-16 sm:py-20 lg:py-24">
                {/* Background layer */}
                <div className="pointer-events-none absolute inset-0 -z-10">
                    <div className="absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary/[0.04] blur-[120px]" />
                </div>

                <div className="w-full md:w-[90%] mx-auto">
                    {/* Section header */}
                    <div className="mx-auto max-w-2xl text-center">
                        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 backdrop-blur-sm">
                            <RiSparklingFill className="size-3.5 text-primary" />
                            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                                Full Service Menu
                            </span>
                        </div>
                        <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                            All {total} services, on-demand
                        </h2>
                        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                            Click any service to see diagnostics, pricing, and what
                            happens on-site. Every job is quoted upfront before we start.
                        </p>
                    </div>

                    {/* Grid */}
                    <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                        {services.map((service, index) => (
                            <ServiceCard
                                key={service.slug}
                                name={service.name}
                                slug={service.slug}
                                features={service.features}
                                image={service.service_banner}
                                intro={service.intro}
                                index={index}
                                variant="default"
                            />
                        ))}
                    </div>

                    {/* Count footer line */}
                    <p className="mt-10 text-center text-xs text-muted-foreground">
                        Showing all {total} services · Updated live
                    </p>
                </div>
            </section>

            {/* ================= WHY CHOOSE STRIP ================= */}
            <section className="border-y border-border bg-secondary/30">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="grid gap-8 md:grid-cols-3">
                        {[
                            {
                                icon: RiToolsLine,
                                title: "ASE-certified mechanics",
                                description:
                                    "10+ years experienced techs on every dispatch — no rookies.",
                            },
                            {
                                icon: RiShieldCheckFill,
                                title: "100% genuine parts",
                                description:
                                    "OEM-grade components with warranty — never cheap knockoffs.",
                            },
                            {
                                icon: RiCustomerService2Fill,
                                title: "24/7/365 availability",
                                description:
                                    "Every service, every day — including weekends and holidays.",
                            },
                        ].map(({ icon: Icon, title, description }) => (
                            <div key={title} className="flex items-start gap-4">
                                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                                    <Icon className="size-5 text-primary" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-foreground">
                                        {title}
                                    </h3>
                                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                        {description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= FINAL CTA ================= */}
            <section className="relative overflow-hidden py-10">
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,oklch(0.514_0.222_16.935/0.12),transparent_70%)]"
                />
                <div className="w-[80%] mx-auto">
                    <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-card p-8 text-center shadow-2xl shadow-primary/10 sm:p-12">
                        {/* Decorative glow */}
                        <div
                            aria-hidden
                            className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-primary/10 blur-3xl"
                        />
                        <div
                            aria-hidden
                            className="pointer-events-none absolute -bottom-24 -left-24 size-64 rounded-full bg-primary/10 blur-3xl"
                        />

                        <div className="relative">
                            <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                                Not sure which service you need?
                            </h2>

                            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
                                Tell us what your car is doing — our dispatcher will route
                                the right mechanic with the right tools in{" "}
                                <strong className="font-medium text-foreground">
                                    {SiteConfig.responseTime}
                                </strong>
                                .
                            </p>

                            {/* CTAs */}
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