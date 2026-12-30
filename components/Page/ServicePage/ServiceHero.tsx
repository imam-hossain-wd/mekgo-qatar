import Link from "next/link";
import {
    RiArrowRightLine,
    RiArrowRightUpLine,
    RiPhoneLine,
    RiWhatsappLine,
    RiTimeFill,
    RiShieldCheckFill,
    RiFlashlightFill,
    RiCheckDoubleLine,
    RiToolsLine,
    RiBatteryChargeLine,
    RiStarFill,
    RiSparklingFill,
} from "@remixicon/react";
import { SiteConfig } from "@/config/siteConfig";
import { services } from "@/data/services/services";

/* ============================================================
   SERVICE HERO
   ============================================================ */
export function ServiceHero() {
    const total = services.length;

    return (
        <section
            className={[
                "relative isolate overflow-hidden",
                // Dark surface in BOTH modes — use foreground as bg
                "bg-foreground text-background",
            ].join(" ")}
        >
            {/* ============================================================
                LAYER 1 — Base atmospheric glows
            ============================================================ */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
                {/* Top-center red bloom */}
                <div className="absolute left-1/2 top-[-20%] h-[600px] w-[1100px] -translate-x-1/2 rounded-full bg-primary/25 blur-[140px]" />
                {/* Bottom-left red glow */}
                <div className="absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[130px]" />
                {/* Bottom-right faint glow */}
                <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[130px]" />
            </div>

            {/* ============================================================
                LAYER 2 — Grid pattern with radial fade
            ============================================================ */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]"
                style={{
                    backgroundImage: `
                        linear-gradient(to right, currentColor 1px, transparent 1px),
                        linear-gradient(to bottom, currentColor 1px, transparent 1px)
                    `,
                    backgroundSize: "48px 48px",
                    maskImage:
                        "radial-gradient(ellipse 75% 65% at 50% 40%, black 20%, transparent 75%)",
                    WebkitMaskImage:
                        "radial-gradient(ellipse 75% 65% at 50% 40%, black 20%, transparent 75%)",
                }}
            />

            {/* ============================================================
                LAYER 3 — Diagonal "speed" beam
            ============================================================ */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            >
                <div className="absolute -top-40 left-1/4 h-[1200px] w-[2px] rotate-[25deg] bg-gradient-to-b from-transparent via-primary/40 to-transparent" />
                <div className="absolute -top-40 left-[30%] h-[1200px] w-px rotate-[25deg] bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
                <div className="absolute -top-40 right-1/4 h-[1200px] w-[2px] rotate-[25deg] bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
            </div>

            {/* ============================================================
                LAYER 4 — Film grain / noise texture
            ============================================================ */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.15] mix-blend-overlay"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E")`,
                }}
            />

            {/* ============================================================
                CONTENT
            ============================================================ */}
            <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-10">
                <div className="mx-auto max-w-4xl text-center">
                    {/* H1 */}
                    <h1 className="mt-7 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
                        Every repair your car needs —{" "}
                        <span className="relative inline-block">
                            <span className="relative z-10 italic text-primary">
                                done at your door
                            </span>
                            {/* Hand-drawn underline */}
                            <svg
                                aria-hidden
                                viewBox="0 0 400 12"
                                className="absolute -bottom-2 left-0 h-3 w-full text-primary/50"
                                preserveAspectRatio="none"
                            >
                                <path
                                    d="M3 9C80 2 180 1 397 6"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                    fill="none"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </span>
                    </h1>


                    {/* CTAs */}
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                        <Link
                            href={SiteConfig.numberCallLink}
                            className="group relative inline-flex h-13 items-center gap-2 overflow-hidden rounded-xl bg-primary px-7 text-sm font-bold text-primary-foreground shadow-2xl shadow-primary/40 transition-all hover:shadow-primary/60"
                        >
                            {/* Shine sweep */}
                            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                            <RiPhoneLine className="relative size-4.5" />
                            <span className="relative">Call for dispatch</span>
                            <RiArrowRightLine className="relative size-4 transition-transform group-hover:translate-x-0.5" />
                        </Link>

                        <Link
                            href="#all-services"
                            className="inline-flex h-13 items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-white/40 hover:bg-white/10"
                        >
                            <RiSparklingFill className="size-4 text-primary" />
                            Browse services
                            <RiArrowRightUpLine className="size-4" />
                        </Link>
                    </div>

                    {/* Trust chips */}
                    <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                        {[
                            { icon: RiTimeFill, label: `${SiteConfig.responseTime} response` },
                            { icon: RiShieldCheckFill, label: "Genuine parts" },
                            { icon: RiFlashlightFill, label: "On-site repair" },
                            { icon: RiCheckDoubleLine, label: "Warranty included" },
                        ].map(({ icon: Icon, label }) => (
                            <li
                                key={label}
                                className="inline-flex items-center gap-2 text-sm text-white/70"
                            >
                                <Icon className="size-4 text-primary" />
                                {label}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}