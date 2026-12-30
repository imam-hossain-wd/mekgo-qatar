// components/sections/FeaturedServices.tsx

import Link from "next/link";
import {
    RiArrowRightLine,
    RiArrowRightUpLine,
    RiTimeFill,
    RiShieldCheckFill,
    RiFlashlightFill,
    RiSparklingFill,
} from "@remixicon/react";
import { services } from "@/data/services/services";
import { SiteConfig } from "@/config/siteConfig";
import { ServiceCard } from "@/components/Shared/Card/ServiceCard";

const FEATURED_SERVICE_SLUGS = [
    "battery-replacement",
    "jump-start",
    "computer-diagnostic",
    "alternator-repair",
    "fuel-pump-repair",
    "starter-motor-repair",
    "ac-repair",
    "brake-pad-repair",
];

interface FeaturedServicesProps {
    title?: string;
    subtitle?: string;
    limit?: number;
}

export function FeaturedServices({
    title = "Our Services",
    subtitle = "Certified mobile mechanics for every breakdown — dispatched to your door in minutes.",
    limit = 8,
}: FeaturedServicesProps) {
    const { responseTime } = SiteConfig;

    const featuredServices = services.filter((service) =>
        FEATURED_SERVICE_SLUGS.some(
            (slug) =>
                service.slug === slug ||
                service.slug.includes(slug) ||
                slug.includes(service.slug)
        )
    );

    const baseServices =
        featuredServices.length > 0 ? featuredServices : services;

    const displayServices = baseServices.slice(0, limit);

    return (
        <section className="relative w-full overflow-hidden bg-background py-8">
            {/* ============ BACKGROUND ATMOSPHERE ============ */}
            <div className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary/[0.05] blur-[120px]" />
                <div
                    className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
                    style={{
                        backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
                        backgroundSize: "64px 64px",
                        maskImage:
                            "radial-gradient(ellipse 70% 50% at 50% 30%, black 10%, transparent 70%)",
                        WebkitMaskImage:
                            "radial-gradient(ellipse 70% 50% at 50% 30%, black 10%, transparent 70%)",
                    }}
                />
            </div>

            <div className="w-full md:w-[90%] mx-auto">
                {/* ============ HEADER ============ */}
                <div className="mx-auto max-w-2xl text-center">
                    {/* Title */}
                    <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                        {title}
                    </h2>

                    {/* Subtitle */}
                    <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                        {subtitle}
                    </p>

                    {/* Trust chips */}
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground">
                            <RiTimeFill className="size-3.5 text-primary" />
                            {responseTime} response
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground">
                            <RiShieldCheckFill className="size-3.5 text-primary" />
                            100% genuine parts
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground">
                            <RiFlashlightFill className="size-3.5 text-primary" />
                            On-site repair
                        </span>
                    </div>
                </div>

                {/* ============ SERVICES GRID ============ */}
                <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                    {displayServices.map((service, index) => (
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

                {/* ============ ALL SERVICES CTA ============ */}
                <div className="mt-12 flex flex-col items-center gap-3 text-center sm:mt-14">
                    <Link
                        href="/services"
                        className="group inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
                    >
                        View All Services
                        <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                </div>
            </div>
        </section>
    );
}