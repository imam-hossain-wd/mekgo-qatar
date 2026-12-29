import Link from "next/link";
import Image from "next/image";
import {
    RiArrowRightLine,
    RiPhoneLine,
    RiShieldCheckFill,
    RiToolsLine,
    RiTimeLine,
    RiHeartFill,
    RiDoubleQuotesL,
    RiAwardLine,
    RiTeamLine,
    RiCheckDoubleLine,
    RiMapPinLine,
} from "@remixicon/react";
import { SiteConfig } from "@/config/siteConfig";

/* ---------- Data ---------- */

const credentials = [
    { icon: RiAwardLine, label: "ASE-certified" },
    { icon: RiShieldCheckFill, label: "Warranty on repairs" },
    { icon: RiTimeLine, label: "10–30 min response" },
];

const values = [
    {
        icon: RiHeartFill,
        title: "Customer-first",
        description:
            "Real humans answer your call. No phone trees, no bots, no runaround — just honest help.",
    },
    {
        icon: RiShieldCheckFill,
        title: "Honest pricing",
        description:
            "We quote upfront before touching your car. What we say is what you pay.",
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
];

/* ---------- Component ---------- */

export function WhoWeAre() {
    return (
        <section
            id="about"
            className="relative isolate overflow-hidden py-8"
        >
            {/* Background glow */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_15%_40%,oklch(0.514_0.222_16.935/0.08),transparent_65%)]"
            />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
                    {/* ================= LEFT: Visual ================= */}
                    <div className="relative order-2 lg:order-1">
                        {/* Main image frame */}
                        <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-black/5">
                            <div className="relative aspect-[4/5] w-full sm:aspect-[4/4] lg:aspect-[4/5]">
                                <Image
                                    src="/images/mechanic-hero.jpg"
                                    alt="Mekgo certified mechanic diagnosing a car on-site"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 45vw"
                                    className="object-cover"
                                    priority={false}
                                />
                                {/* Gradient overlay for badge legibility */}
                                <div
                                    aria-hidden
                                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"
                                />

                                {/* Bottom overlay — signature */}
                                <div className="absolute inset-x-0 bottom-0 p-6">
                                    <div className="flex items-end justify-between gap-4">
                                        <div>
                                            <p className="text-xs font-medium uppercase tracking-widest text-white/70">
                                                Since {SiteConfig.founded}
                                            </p>
                                            <p className="mt-1 text-lg font-semibold text-white">
                                                Trusted by drivers across {SiteConfig.city}
                                            </p>
                                        </div>
                                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary shadow-lg">
                                            <RiToolsLine className="size-5 text-primary-foreground" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating badge — top left: experience */}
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

                        {/* Floating badge — bottom right: satisfaction */}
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

                    {/* ================= RIGHT: Content ================= */}
                    <div className="order-1 lg:order-2">
                        {/* Eyebrow */}
                        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                            Who we are
                        </p>

                        {/* Headline */}
                        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Built around one idea:{" "}
                            <span className="text-primary">
                                help arrives when you need it
                            </span>
                        </h2>

                        {/* Story paragraphs */}
                        <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                            <p>
                                {SiteConfig.brandName} started in {SiteConfig.founded} with a
                                simple observation: when your car breaks down, the hardest part
                                isn&apos;t the repair — it&apos;s the waiting. Tow trucks take
                                hours. Garages take days. We decided that wasn&apos;t good
                                enough.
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
                        </div>

                        {/* Credential pills */}
                        <ul className="mt-7 flex flex-wrap gap-2">
                            {credentials.map(({ icon: Icon, label }) => (
                                <li
                                    key={label}
                                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground"
                                >
                                    <Icon className="size-3.5 text-primary" />
                                    {label}
                                </li>
                            ))}
                        </ul>

                        {/* Values grid */}
                        <div className="mt-9 grid gap-4 sm:grid-cols-2">
                            {values.map(({ icon: Icon, title, description }) => (
                                <div
                                    key={title}
                                    className="rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
                                >
                                    <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">
                                        <Icon className="size-4.5 text-primary" />
                                    </div>
                                    <h3 className="mt-3 text-sm font-semibold text-foreground">
                                        {title}
                                    </h3>
                                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                        {description}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Signature quote */}
                        <figure className="mt-9 rounded-2xl border-l-4 border-primary bg-secondary/40 p-5">
                            <RiDoubleQuotesL className="size-6 text-primary/40" />
                            <blockquote className="mt-2 text-base font-medium leading-relaxed text-foreground">
                                &ldquo;We don&apos;t just fix cars. We get people back to
                                their lives — fast, fair, and without the runaround.&rdquo;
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

                        {/* CTAs */}
                        <div className="mt-9 flex flex-wrap items-center gap-3">
                            <Link
                                href={SiteConfig.numberCallLink}
                                className="group inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
                            >
                                <RiPhoneLine className="size-4.5" />
                                Talk to a mechanic
                                <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                            <Link
                                href="/about"
                                className="inline-flex h-12 items-center gap-1.5 px-3 text-sm font-medium text-foreground underline-offset-4 hover:underline"
                            >
                                Read our full story
                                <RiArrowRightLine className="size-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}