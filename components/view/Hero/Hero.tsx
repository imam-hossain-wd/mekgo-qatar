// import Link from "next/link";
// import {
//     RiArrowRightLine,
//     RiPhoneLine,
//     RiWhatsappLine,
//     RiShieldCheckFill,
//     RiTimeLine,
//     RiToolsLine,
//     RiBatteryChargeLine,
//     RiCheckDoubleLine,
// } from "@remixicon/react";
// import { SiteConfig } from "@/config/siteConfig";

// const trustPillars = [
//     { icon: RiTimeLine, label: `${SiteConfig.responseTime} response` },
//     { icon: RiShieldCheckFill, label: "ASE-certified mechanics" },
//     { icon: RiCheckDoubleLine, label: "Transparent pricing" },
//     { icon: RiToolsLine, label: "All makes & models" },
// ];

// const quickStats = [
//     { value: "24/7", label: "Emergency dispatch" },
//     { value: "90%", label: "Fixed onsite" },
//     { value: "10+", label: "Years certified" },
// ];

// export function Hero() {
//     return (
//         <section className="relative isolate overflow-hidden bg-zinc-950 text-white">
//             {/* ============================================================
//                 LAYER 1 — Deep atmospheric glows
//             ============================================================ */}
//             <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
//                 {/* Primary red bloom — top center */}
//                 <div className="absolute left-1/2 top-[-25%] h-[700px] w-[1200px] -translate-x-1/2 rounded-full bg-primary/25 blur-[160px]" />
//                 {/* Right-side warm glow */}
//                 <div className="absolute top-1/3 -right-32 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[140px]" />
//                 {/* Bottom-left cool accent */}
//                 <div className="absolute -bottom-40 -left-32 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[130px]" />
//             </div>

//             {/* ============================================================
//                 LAYER 2 — Grid pattern with radial fade
//             ============================================================ */}
//             <div
//                 aria-hidden
//                 className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
//                 style={{
//                     backgroundImage: `
//                         linear-gradient(to right, currentColor 1px, transparent 1px),
//                         linear-gradient(to bottom, currentColor 1px, transparent 1px)
//                     `,
//                     backgroundSize: "56px 56px",
//                     maskImage:
//                         "radial-gradient(ellipse 75% 65% at 50% 40%, black 20%, transparent 75%)",
//                     WebkitMaskImage:
//                         "radial-gradient(ellipse 75% 65% at 50% 40%, black 20%, transparent 75%)",
//                 }}
//             />

//             {/* ============================================================
//                 LAYER 3 — Diagonal speed beams
//             ============================================================ */}
//             <div
//                 aria-hidden
//                 className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
//             >
//                 <div className="absolute -top-40 left-[18%] h-[1200px] w-[1.5px] rotate-[22deg] bg-gradient-to-b from-transparent via-primary/35 to-transparent" />
//                 <div className="absolute -top-40 left-[26%] h-[1200px] w-px rotate-[22deg] bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
//                 <div className="absolute -top-40 right-[20%] h-[1200px] w-[1.5px] rotate-[22deg] bg-gradient-to-b from-transparent via-primary/25 to-transparent" />
//                 <div className="absolute -top-40 right-[28%] h-[1200px] w-px rotate-[22deg] bg-gradient-to-b from-transparent via-primary/15 to-transparent" />
//             </div>

//             {/* ============================================================
//                 LAYER 4 — Film grain texture
//             ============================================================ */}
//             <div
//                 aria-hidden
//                 className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12] mix-blend-overlay"
//                 style={{
//                     backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E")`,
//                 }}
//             />

//             {/* ============================================================
//                 CONTENT
//             ============================================================ */}
//             <div className="mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 lg:px-8 lg:pt-28 lg:pb-28">
//                 <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
//                     {/* ==================== LEFT: CONTENT ==================== */}
//                     <div className="max-w-2xl">
//                         {/* Live badge */}
//                         <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 backdrop-blur-md">
//                             <span className="relative flex size-2">
//                                 <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
//                                 <span className="relative inline-flex size-2 rounded-full bg-primary" />
//                             </span>
//                             <span className="text-xs font-semibold uppercase tracking-wider text-white/90">
//                                 24/7 Doorstep Service · {SiteConfig.location},{" "}
//                                 {SiteConfig.country}
//                             </span>
//                         </div>

//                         {/* H1 */}
//                         <h1 className="mt-7 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.75rem] xl:text-[4rem] xl:leading-[1.02]">
//                             Car trouble?{" "}
//                             <span className="relative inline-block whitespace-nowrap">
//                                 <span className="relative z-10 italic text-primary">
//                                     We come to you
//                                 </span>
//                                 {/* Hand-drawn underline */}
//                                 <svg
//                                     aria-hidden
//                                     viewBox="0 0 320 12"
//                                     className="absolute -bottom-2 left-0 h-3 w-full text-primary/50"
//                                     preserveAspectRatio="none"
//                                 >
//                                     <path
//                                         d="M3 9C80 2 180 1 317 6"
//                                         stroke="currentColor"
//                                         strokeWidth="4"
//                                         fill="none"
//                                         strokeLinecap="round"
//                                     />
//                                 </svg>
//                             </span>{" "}
//                             — fast.
//                         </h1>

//                         {/* Subheading */}
//                         <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl">
//                             Certified mobile mechanics delivering{" "}
//                             <strong className="font-semibold text-white">
//                                 on-site diagnostics, battery replacement, and full
//                                 repairs
//                             </strong>{" "}
//                             across {SiteConfig.city}. In{" "}
//                             <strong className="font-semibold text-white">
//                                 {SiteConfig.responseTime}
//                             </strong>
//                             , with upfront pricing you can trust.
//                         </p>

//                         {/* CTAs */}
//                         <div className="mt-10 flex flex-wrap items-center gap-3">
//                             <Link
//                                 href={SiteConfig.numberCallLink}
//                                 className="group relative inline-flex h-13 items-center gap-2 overflow-hidden rounded-xl bg-primary px-7 text-sm font-bold text-primary-foreground shadow-2xl shadow-primary/40 transition-all hover:shadow-primary/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
//                             >
//                                 <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
//                                 <RiPhoneLine className="relative size-4.5" />
//                                 <span className="relative">{SiteConfig?.displayNumber}</span>
//                                 <RiArrowRightLine className="relative size-4 transition-transform group-hover:translate-x-0.5" />
//                             </Link>

//                             <Link
//                                 href={SiteConfig.whatsappCallLink}
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 className="inline-flex h-13 items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-white/40 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40"
//                             >
//                                 <RiWhatsappLine className="size-4.5 text-[#25D366]" />
//                                 WhatsApp us
//                             </Link>
//                         </div>

//                         {/* Trust pillars */}
//                         <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 sm:max-w-lg">
//                             {trustPillars.map(({ icon: Icon, label }) => (
//                                 <li
//                                     key={label}
//                                     className="flex items-center gap-2.5 text-sm text-white/70"
//                                 >
//                                     <span className="flex size-5 shrink-0 items-center justify-center rounded-md bg-primary/15">
//                                         <Icon className="size-3.5 text-primary" />
//                                     </span>
//                                     {label}
//                                 </li>
//                             ))}
//                         </ul>
//                     </div>

//                     {/* ==================== RIGHT: LIVE DISPATCH BOARD ==================== */}
//                     <div className="relative">
//                         {/* Glow behind card */}
//                         <div
//                             aria-hidden
//                             className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-primary/10 blur-3xl"
//                         />

//                         <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 shadow-2xl shadow-black/60 backdrop-blur-xl">
//                             {/* Card header */}
//                             <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-6 py-4">
//                                 <div className="flex items-center gap-2">
//                                     <span className="relative flex size-2.5">
//                                         <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
//                                         <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
//                                     </span>
//                                     <span className="text-sm font-semibold text-white">
//                                         Live Dispatch Board
//                                     </span>
//                                 </div>
//                                 <span className="rounded-full border border-primary/30 bg-primary/15 px-2.5 py-1 text-xs font-semibold text-primary">
//                                     Active now
//                                 </span>
//                             </div>

//                             {/* Card body */}
//                             <div className="space-y-5 p-6">
//                                 <div>
//                                     <div className="flex items-center justify-between text-sm">
//                                         <span className="font-medium text-white">
//                                             Next available mechanic
//                                         </span>
//                                         <span className="font-mono text-xs text-white/60">
//                                             ETA ~12 min
//                                         </span>
//                                     </div>
//                                     <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
//                                         <div className="h-full w-3/4 rounded-full bg-primary shadow-sm shadow-primary/50" />
//                                     </div>
//                                 </div>

//                                 <div className="grid grid-cols-2 gap-3">
//                                     {[
//                                         { icon: RiBatteryChargeLine, label: "Battery replacement" },
//                                         { icon: RiToolsLine, label: "Diagnostics & repair" },
//                                     ].map(({ icon: Icon, label }) => (
//                                         <div
//                                             key={label}
//                                             className="rounded-xl border border-white/10 bg-white/[0.03] p-3 transition-colors hover:border-primary/40 hover:bg-primary/5"
//                                         >
//                                             <Icon className="size-5 text-primary" />
//                                             <p className="mt-2 text-xs font-medium text-white">
//                                                 {label}
//                                             </p>
//                                         </div>
//                                     ))}
//                                 </div>

//                                 <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-5">
//                                     {quickStats.map(({ value, label }) => (
//                                         <div key={label} className="text-center">
//                                             <p className="font-mono text-xl font-bold text-white">
//                                                 {value}
//                                             </p>
//                                             <p className="mt-0.5 text-[11px] leading-tight text-white/60">
//                                                 {label}
//                                             </p>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Floating badge — bottom-left */}
//                         <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-white/10 bg-black/60 px-4 py-3 shadow-2xl shadow-black/50 backdrop-blur-xl sm:block lg:-left-8">
//                             <div className="flex items-center gap-3">
//                                 <div className="flex size-10 items-center justify-center rounded-xl bg-primary/15">
//                                     <RiShieldCheckFill className="size-5 text-primary" />
//                                 </div>
//                                 <div>
//                                     <p className="text-xs font-semibold text-white">
//                                         Genuine parts
//                                     </p>
//                                     <p className="text-[11px] text-white/60">
//                                         Warranty included
//                                     </p>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Floating badge — top-right */}
//                         <div className="absolute -top-5 -right-3 hidden rounded-2xl border border-white/10 bg-black/60 px-4 py-3 shadow-2xl shadow-black/50 backdrop-blur-xl sm:block lg:-right-6">
//                             <div className="flex items-center gap-2">
//                                 <span className="relative flex size-2.5">
//                                     <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
//                                     <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
//                                 </span>
//                                 <p className="text-xs font-semibold text-white">
//                                     5–15 min arrival
//                                 </p>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* ============================================================
//                 Bottom edge — subtle red separator
//             ============================================================ */}
//             <div
//                 aria-hidden
//                 className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
//             />
//         </section>
//     );
// }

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
} from "@remixicon/react";
import { SiteConfig } from "@/config/siteConfig";

const trustPillars = [
    { icon: RiTimeLine, label: `${SiteConfig.responseTime} response` },
    { icon: RiShieldCheckFill, label: "ASE-certified mechanics" },
    { icon: RiCheckDoubleLine, label: "Transparent pricing" },
    { icon: RiToolsLine, label: "All makes & models" },
];

const quickStats = [
    { value: "24/7", label: "Dispatch" },
    { value: "90%", label: "Fixed onsite" },
    { value: "10+", label: "Yrs certified" },
];

export function Hero() {
    return (
        <section className="relative isolate overflow-hidden bg-zinc-950 text-white">
            {/* ============ Background layers ============ */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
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

            {/* ============ Content — compact ============ */}
            <div className="mx-auto max-w-7xl px-4 pt-12 pb-14 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20 lg:pb-20">
                <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
                    {/* ============ LEFT ============ */}
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 backdrop-blur-md">
                            <span className="relative flex size-2">
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
                                <span className="relative inline-flex size-2 rounded-full bg-primary" />
                            </span>
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-white/90">
                                24/7 · {SiteConfig.location}, {SiteConfig.country}
                            </span>
                        </div>

                        <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.5rem] xl:leading-[1.02]">
                            Car trouble?{" "}
                            <span className="relative inline-block whitespace-nowrap">
                                <span className="relative z-10 italic text-primary">
                                    We come to you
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
                            </span>{" "}
                            — fast.
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                            Certified mobile mechanics delivering{" "}
                            <strong className="font-semibold text-white">
                                on-site diagnostics, battery replacement, and full
                                repairs
                            </strong>{" "}
                            across {SiteConfig.city} — with upfront pricing you can trust.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <Link
                                href={SiteConfig.numberCallLink}
                                className="group relative inline-flex h-12 items-center gap-2 overflow-hidden rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground shadow-2xl shadow-primary/40 transition-all hover:shadow-primary/60"
                            >
                                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                                <RiPhoneLine className="relative size-4.5" />
                                <span className="relative">Call for dispatch</span>
                                <RiArrowRightLine className="relative size-4 transition-transform group-hover:translate-x-0.5" />
                            </Link>

                            <Link
                                href={SiteConfig.whatsappCallLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-white/40 hover:bg-white/10"
                            >
                                <RiWhatsappLine className="size-4.5 text-[#25D366]" />
                                WhatsApp
                            </Link>

                            <Link
                                href="/services"
                                className="inline-flex h-12 items-center gap-1.5 px-2 text-sm font-medium text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline"
                            >
                                Browse services
                                <RiArrowRightLine className="size-4" />
                            </Link>
                        </div>

                        {/* 4 trust pillars — one row */}
                        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
                            {trustPillars.map(({ icon: Icon, label }) => (
                                <li
                                    key={label}
                                    className="flex items-center gap-2 text-xs text-white/70"
                                >
                                    <span className="flex size-5 shrink-0 items-center justify-center rounded-md bg-primary/15">
                                        <Icon className="size-3 text-primary" />
                                    </span>
                                    <span className="leading-tight">{label}</span>
                                </li>
                            ))}
                        </ul>

                        {/* Social proof */}
                        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5">
                            <div className="flex items-center gap-1.5">
                                <div className="flex items-center gap-0.5 text-primary">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <RiStarFill key={i} className="size-3.5" />
                                    ))}
                                </div>
                                <span className="text-xs font-semibold text-white">
                                    4.9
                                </span>
                                <span className="text-xs text-white/60">
                                    · 1,200+ repairs
                                </span>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-white/60">
                                <RiMapPinLine className="size-3.5 text-primary" />
                                {SiteConfig.serviceAreas.length}+ neighborhoods
                            </div>
                        </div>
                    </div>

                    {/* ============ RIGHT — Dispatch Board ============ */}
                    <div className="relative">
                        <div
                            aria-hidden
                            className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-primary/10 blur-3xl"
                        />

                        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 shadow-2xl shadow-black/60 backdrop-blur-xl">
                            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3.5">
                                <div className="flex items-center gap-2">
                                    <span className="relative flex size-2.5">
                                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
                                        <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
                                    </span>
                                    <span className="text-sm font-semibold text-white">
                                        Live Dispatch
                                    </span>
                                </div>
                                <span className="rounded-full border border-primary/30 bg-primary/15 px-2.5 py-1 text-[11px] font-semibold text-primary">
                                    Active
                                </span>
                            </div>

                            <div className="space-y-4 p-5">
                                <div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-medium text-white">
                                            Next mechanic
                                        </span>
                                        <span className="font-mono text-xs text-white/60">
                                            ETA ~12 min
                                        </span>
                                    </div>
                                    <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-white/10">
                                        <div className="h-full w-3/4 rounded-full bg-primary shadow-sm shadow-primary/50" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-2.5">
                                    {[
                                        { icon: RiBatteryChargeLine, label: "Battery" },
                                        { icon: RiToolsLine, label: "Diagnostics" },
                                    ].map(({ icon: Icon, label }) => (
                                        <div
                                            key={label}
                                            className="rounded-xl border border-white/10 bg-white/[0.03] p-3 transition-colors hover:border-primary/40 hover:bg-primary/5"
                                        >
                                            <Icon className="size-5 text-primary" />
                                            <p className="mt-1.5 text-xs font-medium text-white">
                                                {label}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
                                    {quickStats.map(({ value, label }) => (
                                        <div key={label} className="text-center">
                                            <p className="font-mono text-lg font-bold text-white">
                                                {value}
                                            </p>
                                            <p className="mt-0.5 text-[10px] leading-tight text-white/60">
                                                {label}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="absolute -bottom-4 -left-4 hidden rounded-2xl border border-white/10 bg-black/60 px-3.5 py-2.5 shadow-2xl shadow-black/50 backdrop-blur-xl sm:block lg:-left-6">
                            <div className="flex items-center gap-2.5">
                                <div className="flex size-9 items-center justify-center rounded-lg bg-primary/15">
                                    <RiShieldCheckFill className="size-4.5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold text-white">
                                        Genuine parts
                                    </p>
                                    <p className="text-[10px] text-white/60">
                                        Warranty included
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute -top-4 -right-3 hidden rounded-2xl border border-white/10 bg-black/60 px-3.5 py-2.5 shadow-2xl shadow-black/50 backdrop-blur-xl sm:block lg:-right-5">
                            <div className="flex items-center gap-2">
                                <span className="relative flex size-2">
                                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
                                    <span className="relative inline-flex size-2 rounded-full bg-primary" />
                                </span>
                                <p className="text-[11px] font-semibold text-white">
                                    5–15 min arrival
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            />
        </section>
    );
}