import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
    RiArrowRightLine,
    RiPhoneLine,
    RiWhatsappLine,
    RiShieldCheckFill,
    RiTimeLine,
    RiToolsLine,
    RiAwardLine,
    RiTeamLine,
    RiHeartFill,
    RiCheckDoubleLine,
    RiDoubleQuotesL,
    RiMapPinLine,
    RiStarFill,
    RiFlashlightFill,
    RiMoneyDollarCircleFill,
    RiCustomerService2Fill,
    RiLeafLine,
    RiTrophyFill,
    RiCompass3Line,
    RiCalendarCheckLine,
    RiUserStarLine,
    RiBuildingLine,
} from "@remixicon/react";
import { SiteConfig } from "@/config/siteConfig";


const credentials = [
    { icon: RiAwardLine, label: "ASE-certified mechanics" },
    { icon: RiShieldCheckFill, label: "Warranty on every repair" },
    { icon: RiTimeLine, label: `${SiteConfig.responseTime} response` },
    { icon: RiCheckDoubleLine, label: "100% transparent pricing" },
];

const values = [
    {
        icon: RiHeartFill,
        title: "Customer-first",
        description:
            "Real humans answer your call. No phone trees, no bots, no runaround — just honest help when you need it most.",
    },
    {
        icon: RiMoneyDollarCircleFill,
        title: "Honest pricing",
        description:
            "We quote upfront before touching your car. What we say is what you pay — no hidden charges, ever.",
    },
    {
        icon: RiToolsLine,
        title: "Craft over shortcuts",
        description:
            "Genuine OEM-grade parts, proper diagnostics, and repairs done right the first time.",
    },
    {
        icon: RiTeamLine,
        title: "Rescue mindset",
        description:
            "Every mechanic on our team treats your breakdown like the emergency it is.",
    },
    {
        icon: RiLeafLine,
        title: "Eco-responsible",
        description:
            "Responsible disposal of oil, batteries, and parts at every job — for a cleaner city.",
    },
    {
        icon: RiCustomerService2Fill,
        title: "Always available",
        description:
            "24 hours a day, 7 days a week, 365 days a year — including holidays.",
    },
];

const timeline = [
    {
        year: "2022",
        icon: RiCompass3Line,
        title: "The idea",
        description:
            "Mekgo was born from a simple frustration: car breakdowns shouldn't mean hours of waiting for a tow truck.",
    },
    {
        year: "2023",
        icon: RiBuildingLine,
        title: "First mobile fleet",
        description:
            "Our first fully-equipped mobile mechanics hit the road in Doha, bringing full diagnostics to driveways.",
    },
    {
        year: "2024",
        icon: RiUserStarLine,
        title: "1,000+ repairs",
        description:
            "Crossed a thousand completed on-site repairs with a 4.9★ average customer rating.",
    },
    {
        year: "2025",
        icon: RiTrophyFill,
        title: "Expanded coverage",
        description:
            `Now serving ${SiteConfig.serviceAreas.length}+ neighborhoods across ${SiteConfig.city} with rapid 10–30 minute dispatch.`,
    },
];

const stats = [
    { value: "1,200+", label: "Repairs completed", icon: RiToolsLine },
    { value: "4.9★", label: "Customer rating", icon: RiStarFill },
    { value: "90%", label: "Fixed on-site", icon: RiCheckDoubleLine },
    { value: "24/7", label: "Emergency coverage", icon: RiTimeLine },
];

const team = [
    {
        name: "Md Ismail",
        role: "Founder & Lead Mechanic",
        specialty: "Engine diagnostics & electrical systems",
        years: "12+ years",
        initial: "M",
    },
    {
        name: "Rahul K.",
        role: "Senior Mobile Mechanic",
        specialty: "Battery systems & hybrid vehicles",
        years: "8+ years",
        initial: "R",
    },
    {
        name: "Ahmed S.",
        role: "Diagnostics Specialist",
        specialty: "OBD-II scanning & ECU troubleshooting",
        years: "10+ years",
        initial: "A",
    },
    {
        name: "Sara M.",
        role: "Customer Experience Lead",
        specialty: "Dispatch coordination & support",
        years: "6+ years",
        initial: "S",
    },
];

const testimonials = [
    {
        name: "Ahmed K.",
        area: "Qatar Sports City",
        text: "Battery died in the parking lot. Called Mekgo, mechanic arrived in 12 minutes, replaced it on the spot. Honestly didn't think service like this existed.",
    },
    {
        name: "Sarah M.",
        area: "Arabian Ranches",
        text: "Transparent pricing, no upsell, fixed my alternator in my driveway. Saved me a tow truck and two days of hassle.",
    },
    {
        name: "Omar T.",
        area: "DAMAC Hills",
        text: "Engine warning light on a Friday night. They came out immediately, diagnosed it, and fixed it. Genuine parts, fair price. Highly recommend.",
    },
];

/* ============================================================
   PAGE
   ============================================================ */

export default function AboutPage() {
    return (
        <main className="relative isolate">
            {/* ================= HERO ================= */}
            <section className="relative isolate overflow-hidden border-b border-border">
                {/* Background */}
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,oklch(0.514_0.222_16.935/0.14),transparent_60%)]"
                />
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,oklch(0_0_0/0.03)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0_0_0/0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent_80%)]"
                />

                <div className="mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 lg:px-8 lg:pt-28 lg:pb-28">
                    <div className="mx-auto max-w-3xl text-center">
                        {/* Eyebrow */}
                        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-xs font-medium tracking-wide text-primary">
                            <span className="relative flex size-2">
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                                <span className="relative inline-flex size-2 rounded-full bg-primary" />
                            </span>
                            About {SiteConfig.brandName}
                        </div>

                        {/* H1 */}
                        <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.05]">
                            We bring the garage{" "}
                            <span className="text-primary">to you</span>
                        </h1>

                        {/* Subhead */}
                        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                            Founded in {SiteConfig.founded}, {SiteConfig.brandName} exists
                            to make car repair fast, honest, and hassle-free — by bringing
                            certified mobile mechanics directly to your doorstep across{" "}
                            {SiteConfig.city}.
                        </p>

                        {/* CTA */}
                        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                            <Link
                                href={SiteConfig.numberCallLink}
                                className="group inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
                            >
                                <RiPhoneLine className="size-4.5" />
                                Call for dispatch
                                <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                            <Link
                                href="#story"
                                className="inline-flex h-12 items-center gap-1.5 rounded-xl border border-border bg-background px-6 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                            >
                                Read our story
                                <RiArrowRightLine className="size-4" />
                            </Link>
                        </div>

                        {/* Credentials strip */}
                        <ul className="mx-auto mt-10 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-3">
                            {credentials.map(({ icon: Icon, label }) => (
                                <li
                                    key={label}
                                    className="inline-flex items-center gap-2 text-sm text-muted-foreground"
                                >
                                    <Icon className="size-4 text-primary" />
                                    {label}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ================= STATS ================= */}
            <section className="border-b border-border bg-secondary/30">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                        {stats.map(({ value, label, icon: Icon }) => (
                            <div
                                key={label}
                                className="flex flex-col items-center text-center md:flex-row md:items-center md:gap-3 md:text-left"
                            >
                                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                                    <Icon className="size-5 text-primary" />
                                </div>
                                <div className="mt-2 md:mt-0">
                                    <p className="font-mono text-2xl font-bold tracking-tight text-foreground">
                                        {value}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {label}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= STORY ================= */}
            <section id="story" className="relative py-20 sm:py-28">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
                        {/* Left: visual */}
                        <div className="relative">
                            <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-black/5">
                                <div className="relative aspect-[4/5] w-full">
                                    <Image
                                        src="/images/mechanic-hero.jpg"
                                        alt="Mekgo certified mechanic diagnosing a car on-site"
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 45vw"
                                        className="object-cover"
                                    />
                                    <div
                                        aria-hidden
                                        className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"
                                    />
                                    <div className="absolute inset-x-0 bottom-0 p-6">
                                        <p className="text-xs font-medium uppercase tracking-widest text-white/70">
                                            Since {SiteConfig.founded}
                                        </p>
                                        <p className="mt-1 text-lg font-semibold text-white">
                                            Trusted by drivers across {SiteConfig.city}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Floating badges */}
                            <div className="absolute -top-4 -left-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-xl sm:-left-5 lg:-left-6">
                                <div className="flex items-center gap-3">
                                    <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                                        <RiAwardLine className="size-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-mono text-base font-bold leading-none text-foreground">
                                            10+
                                        </p>
                                        <p className="mt-1 text-[11px] leading-none text-muted-foreground">
                                            Years certified
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute -right-3 bottom-16 rounded-2xl border border-border bg-card px-4 py-3 shadow-xl sm:-right-5 lg:-right-6">
                                <div className="flex items-center gap-3">
                                    <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                                        <RiCheckDoubleLine className="size-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-mono text-base font-bold leading-none text-foreground">
                                            90%
                                        </p>
                                        <p className="mt-1 text-[11px] leading-none text-muted-foreground">
                                            Fixed on-site
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: copy */}
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                                Our story
                            </p>
                            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                                Built around one idea:{" "}
                                <span className="text-primary">
                                    help arrives when you need it
                                </span>
                            </h2>

                            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                                <p>
                                    {SiteConfig.brandName} started in {SiteConfig.founded}{" "}
                                    with a simple observation: when your car breaks down, the
                                    hardest part isn&apos;t the repair — it&apos;s the waiting.
                                    Tow trucks take hours. Garages take days. We decided that
                                    wasn&apos;t good enough.
                                </p>
                                <p>
                                    Today, our ASE-certified mobile mechanics bring{" "}
                                    <strong className="font-medium text-foreground">
                                        full diagnostics, genuine parts, and honest pricing
                                    </strong>{" "}
                                    directly to your driveway, office, or roadside — across{" "}
                                    {SiteConfig.city} and {SiteConfig.serviceAreas.length}+
                                    neighborhoods.
                                </p>
                                <p>
                                    We&apos;re not a garage with a phone number. We&apos;re a
                                    rescue team on wheels — and we treat every breakdown like
                                    the emergency it is.
                                </p>
                            </div>

                            {/* Signature quote */}
                            <figure className="mt-8 rounded-2xl border-l-4 border-primary bg-secondary/40 p-5">
                                <RiDoubleQuotesL className="size-6 text-primary/40" />
                                <blockquote className="mt-2 text-base font-medium leading-relaxed text-foreground">
                                    &ldquo;We don&apos;t just fix cars. We get people back to
                                    their lives — fast, fair, and without the
                                    runaround.&rdquo;
                                </blockquote>
                                <figcaption className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                                    <span className="flex size-7 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">
                                        M
                                    </span>
                                    <span>
                                        <span className="font-semibold text-foreground">
                                            {SiteConfig.authorName}
                                        </span>{" "}
                                        · Founder, {SiteConfig.brandName}
                                    </span>
                                </figcaption>
                            </figure>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= VALUES ================= */}
            <section className="relative overflow-hidden bg-secondary/30 py-20 sm:py-28">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                            What we stand for
                        </p>
                        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Six principles. Zero compromises.
                        </h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            These aren&apos;t posters on a wall — they&apos;re the rules
                            every Mekgo mechanic follows on every call.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {values.map(({ icon: Icon, title, description }) => (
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

            {/* ================= TIMELINE ================= */}
            <section className="relative py-20 sm:py-28">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                            Our journey
                        </p>
                        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            From one idea to {SiteConfig.city}&apos;s rescue team
                        </h2>
                    </div>

                    <div className="relative mt-14">
                        {/* Connector line (desktop) */}
                        <div
                            aria-hidden
                            className="absolute top-8 left-0 hidden h-px w-full bg-gradient-to-r from-transparent via-border to-transparent lg:block"
                        />

                        <div className="grid gap-8 lg:grid-cols-4">
                            {timeline.map(({ year, icon: Icon, title, description }) => (
                                <div key={year} className="relative">
                                    <div className="relative flex size-16 items-center justify-center rounded-2xl border border-border bg-card shadow-sm">
                                        <Icon className="size-7 text-primary" />
                                        <span className="absolute -top-2 -right-2 flex items-center justify-center rounded-full bg-primary px-2 py-0.5 font-mono text-[10px] font-bold text-primary-foreground">
                                            {year}
                                        </span>
                                    </div>
                                    <h3 className="mt-5 text-base font-semibold text-foreground">
                                        {title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                        {description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= TEAM ================= */}
            <section className="relative overflow-hidden bg-secondary/30 py-20 sm:py-28">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                            The people behind Mekgo
                        </p>
                        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Meet the rescue team
                        </h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            Certified. Experienced. And genuinely invested in getting you
                            back on the road.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {team.map(({ name, role, specialty, years, initial }) => (
                            <div
                                key={name}
                                className="group rounded-2xl border border-border bg-card p-6 text-center transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
                            >
                                <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-xl font-bold text-primary transition-transform group-hover:scale-105">
                                    {initial}
                                </div>
                                <h3 className="mt-4 text-base font-semibold text-foreground">
                                    {name}
                                </h3>
                                <p className="mt-0.5 text-sm font-medium text-primary">
                                    {role}
                                </p>
                                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                                    {specialty}
                                </p>
                                <p className="mt-3 inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-foreground">
                                    <RiAwardLine className="size-3 text-primary" />
                                    {years}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= COVERAGE ================= */}
            <section className="relative py-20 sm:py-28">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                            Where we work
                        </p>
                        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Serving {SiteConfig.city} & beyond
                        </h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            Fast mobile dispatch across {SiteConfig.serviceAreas.length}+
                            neighborhoods. If you&apos;re nearby, we&apos;ll be there.
                        </p>
                    </div>

                    <div className="mt-12 flex flex-wrap justify-center gap-2.5">
                        {SiteConfig.serviceAreas.map(({ name, slug }) => (
                            <Link
                                key={slug}
                                href={`/area-we-serve/${slug}`}
                                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                            >
                                <RiMapPinLine className="size-3.5 text-primary" />
                                {name}
                            </Link>
                        ))}
                    </div>

                    <div className="mt-10 text-center">
                        <Link
                            href="/area-we-serve"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                        >
                            View all service areas
                            <RiArrowRightLine className="size-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ================= TESTIMONIALS ================= */}
            <section className="relative overflow-hidden bg-secondary/30 py-20 sm:py-28">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                            Customer stories
                        </p>
                        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Trusted by drivers across {SiteConfig.city}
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
                                        <p className="text-xs text-muted-foreground">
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
                                Ready when your car isn&apos;t
                            </h2>
                            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
                                One call puts a certified mechanic at your location in as
                                little as{" "}
                                <strong className="font-medium text-foreground">
                                    10 minutes
                                </strong>
                                . No tow truck. No waiting room. Just help.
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