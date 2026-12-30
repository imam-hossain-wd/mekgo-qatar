import type { Metadata } from "next";
import Link from "next/link";
import {
    RiArrowRightLine,
    RiPhoneLine,
    RiWhatsappLine,
    RiTimeFill,
    RiShieldCheckFill,
    RiFlashlightFill,
    RiCheckDoubleLine,
    RiToolsFill,
    RiStarFill,
    RiMapPinLine,
    RiSparklingFill,
} from "@remixicon/react";
import { projectData } from "@/data/ProjectData";
import { SiteConfig } from "@/config/siteConfig";
import { ProjectCard } from "@/components/Shared/Card/ProjectCard";


const heroChips = [
    { icon: RiTimeFill, label: `${SiteConfig.responseTime} response` },
    { icon: RiShieldCheckFill, label: "Genuine parts" },
    { icon: RiFlashlightFill, label: "On-site repair" },
    { icon: RiCheckDoubleLine, label: "Warranty included" },
];

/* ============================================================
   PAGE
   ============================================================ */
export default function ProjectsPage() {
    const total = projectData.length;

    return (
        <main className="relative isolate">
            {/* ================= HERO ================= */}
            <section className="relative isolate overflow-hidden bg-zinc-950 text-white">
                {/* Background layers */}
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-10"
                >
                    <div className="absolute left-1/2 top-[-25%] h-[600px] w-[1100px] -translate-x-1/2 rounded-full bg-primary/25 blur-[150px]" />
                    <div className="absolute top-1/3 -right-32 h-[450px] w-[450px] rounded-full bg-primary/15 blur-[130px]" />
                    <div className="absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full bg-primary/10 blur-[120px]" />
                </div>

                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
                    style={{
                        backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
                        backgroundSize: "56px 56px",
                        maskImage:
                            "radial-gradient(ellipse 75% 65% at 50% 40%, black 20%, transparent 75%)",
                        WebkitMaskImage:
                            "radial-gradient(ellipse 75% 65% at 50% 40%, black 20%, transparent 75%)",
                    }}
                />

                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
                >
                    <div className="absolute -top-40 left-[18%] h-[1100px] w-[1.5px] rotate-[22deg] bg-gradient-to-b from-transparent via-primary/35 to-transparent" />
                    <div className="absolute -top-40 left-[26%] h-[1100px] w-px rotate-[22deg] bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
                    <div className="absolute -top-40 right-[20%] h-[1100px] w-[1.5px] rotate-[22deg] bg-gradient-to-b from-transparent via-primary/25 to-transparent" />
                </div>

                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12] mix-blend-overlay"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E")`,
                    }}
                />

                {/* Content */}
                <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 sm:pt-18 lg:px-8 lg:pt-22 lg:pb-20">
                    <div className="mx-auto max-w-3xl text-center">
                        {/* Live eyebrow */}
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 backdrop-blur-md">
                            <span className="relative flex size-2">
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
                                <span className="relative inline-flex size-2 rounded-full bg-primary" />
                            </span>
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-white/90">
                                {total}+ completed jobs · {SiteConfig.city}
                            </span>
                        </div>

                        {/* H1 */}
                        <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                            Real repairs.{" "}
                            <span className="relative inline-block whitespace-nowrap">
                                <span className="relative z-10 italic text-primary">
                                    Real results.
                                </span>
                                <svg
                                    aria-hidden
                                    viewBox="0 0 320 12"
                                    className="absolute -bottom-2 left-0 h-3 w-full text-primary/50"
                                    preserveAspectRatio="none"
                                >
                                    <path
                                        d="M3 9C80 2 180 1 317 6"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                        fill="none"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </span>
                        </h1>

                        {/* Subhead */}
                        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                            Every job below was completed on-site — no tow truck, no
                            garage wait. Explore real repairs by our certified
                            mechanics across {SiteConfig.city}.
                        </p>

                        {/* Trust chips */}
                        <ul className="mt-8 flex flex-wrap items-center justify-center gap-2">
                            {heroChips.map(({ icon: Icon, label }) => (
                                <li
                                    key={label}
                                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 backdrop-blur-md"
                                >
                                    <Icon className="size-3.5 text-primary" />
                                    {label}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom edge */}
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
                />
            </section>

            {/* ================= ALL PROJECTS ================= */}
            <section
                id="all-projects"
                className="relative overflow-hidden py-16 sm:py-20 lg:py-24"
            >
                {/* Background atmosphere */}
                <div className="pointer-events-none absolute inset-0 -z-10">
                    <div className="absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary/[0.05] blur-[120px]" />
                    <div
                        className="absolute inset-0 opacity-[0.025]"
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

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="mx-auto max-w-2xl text-center">
                        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 backdrop-blur-sm">
                            <RiSparklingFill className="size-3.5 text-primary" />
                            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                                Portfolio
                            </span>
                        </div>
                        <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                            All completed projects
                        </h2>
                        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                            Click any project to see the location, issue, repair
                            details, and how long it took — all on-site.
                        </p>
                    </div>

                    {/* Grid — 4 cols on desktop */}
                    <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                        {projectData.map((project, index) => (
                            <ProjectCard
                                key={project.slug}
                                project={project}
                                index={index}
                                priority={index < 4}
                            />
                        ))}
                    </div>

                    {/* Count footer */}
                    <p className="mt-10 text-center text-xs text-muted-foreground">
                        Showing all {total} projects · Updated live
                    </p>
                </div>
            </section>

            {/* ================= TRUST STRIP ================= */}
            <section className="border-y border-border bg-secondary/30">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="grid gap-8 md:grid-cols-3">
                        {[
                            {
                                icon: RiToolsFill,
                                title: "Certified workmanship",
                                description:
                                    "ASE-certified mechanics on every job — no shortcuts, no rookies.",
                            },
                            {
                                icon: RiShieldCheckFill,
                                title: "Genuine parts only",
                                description:
                                    "OEM-grade components with warranty — never cheap knockoffs.",
                            },
                            {
                                icon: RiMapPinLine,
                                title: `${SiteConfig.serviceAreas.length}+ areas covered`,
                                description: `Fast mobile dispatch across ${SiteConfig.city} — 24/7.`,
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
                        <div
                            aria-hidden
                            className="pointer-events-none absolute -bottom-24 -left-24 size-64 rounded-full bg-primary/10 blur-3xl"
                        />

                        <div className="relative">
                            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary/10">
                                <RiFlashlightFill className="size-7 text-primary" />
                            </div>

                            <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                                Your car could be next
                            </h2>

                            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
                                One call puts a certified mechanic at your location in as
                                little as{" "}
                                <strong className="font-medium text-foreground">
                                    10 minutes
                                </strong>
                                . We&apos;ll handle it the same way we handled every job
                                above.
                            </p>

                            {/* Rating row */}
                            <div className="mt-6 flex items-center justify-center gap-2">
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
                                Available 24/7 · No appointment needed · Transparent
                                pricing
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}