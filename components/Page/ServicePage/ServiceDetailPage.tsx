import Link from "next/link";
import Image from "next/image";
import {
    RiArrowLeftLine,
    RiArrowRightLine,
    RiPhoneLine,
    RiWhatsappLine,
    RiCheckLine,
    RiShieldCheckFill,
    RiTimeFill,
    RiFlashlightFill,
    RiAlertFill,
    RiToolsFill,
    RiArrowRightUpLine,
    RiSparklingFill,
    RiQuestionLine,
    RiCheckDoubleLine,
    RiCustomerService2Fill,
} from "@remixicon/react";
import { SiteConfig } from "@/config/siteConfig";
import { ServiceCard } from "@/components/Shared/Card/ServiceCard";
import type { ServiceType } from "@/types/service";

/* ============================================================
   TYPES
   ============================================================ */
interface ServiceDetailPageProps {
    service: ServiceType;
    related: ServiceType[];
}

/* ============================================================
   PAGE
   ============================================================ */
export function ServiceDetailPage({
    service,
    related,
}: ServiceDetailPageProps) {
    const heroChips = [
        { icon: RiTimeFill, label: `${SiteConfig.responseTime} response` },
        { icon: RiShieldCheckFill, label: "Genuine parts" },
        { icon: RiFlashlightFill, label: "On-site repair" },
        { icon: RiCheckDoubleLine, label: "Warranty included" },
    ];

    return (
        <main className="relative isolate">
            {/* ================= BREADCRUMB ================= */}
            <div className="border-b border-border bg-background">
                <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
                    <nav
                        aria-label="Breadcrumb"
                        className="flex items-center gap-1.5 text-xs text-muted-foreground"
                    >
                        <Link
                            href="/"
                            className="transition-colors hover:text-primary"
                        >
                            Home
                        </Link>
                        <span className="text-border">/</span>
                        <Link
                            href="/services"
                            className="transition-colors hover:text-primary"
                        >
                            Services
                        </Link>
                        <span className="text-border">/</span>
                        <span className="truncate font-medium text-foreground">
                            {service.name}
                        </span>
                    </nav>
                </div>
            </div>

            {/* ================= DARK HERO ================= */}
            <section className="relative isolate overflow-hidden bg-zinc-950 text-white">
                {/* Atmospheric background */}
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
                    <div className="absolute -top-40 right-[20%] h-[1100px] w-[1.5px] rotate-[22deg] bg-gradient-to-b from-transparent via-primary/25 to-transparent" />
                </div>

                {/* Content */}
                <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16 lg:pb-20">
                    {/* Back link */}
                    <Link
                        href="/services"
                        className="group inline-flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
                    >
                        <RiArrowLeftLine className="size-4 transition-transform group-hover:-translate-x-0.5" />
                        Back to all services
                    </Link>

                    <div className="mt-6 grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
                        {/* ============ LEFT: Copy ============ */}
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 backdrop-blur-md">
                                <span className="relative flex size-2">
                                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
                                    <span className="relative inline-flex size-2 rounded-full bg-primary" />
                                </span>
                                <span className="text-[11px] font-semibold uppercase tracking-wider text-white/90">
                                    {service.name} · 24/7 dispatch
                                </span>
                            </div>

                            <h1 className="mt-5 text-balance text-3xl font-semibold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
                                {service.title}
                            </h1>

                            {service.intro?.subheading && (
                                <p className="mt-5 text-lg font-medium italic text-primary sm:text-xl">
                                    {service.intro.subheading}
                                </p>
                            )}

                            {service.intro?.content && (
                                <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
                                    {service.intro.content}
                                </p>
                            )}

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
                            </div>

                            <ul className="mt-8 flex flex-wrap gap-2">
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

                        {/* ============ RIGHT: Service image ============ */}
                        <div className="relative">
                            <div
                                aria-hidden
                                className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-primary/10 blur-3xl"
                            />
                            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 shadow-2xl shadow-black/60 backdrop-blur-xl">
                                <div className="relative aspect-[4/3] w-full">
                                    {service.service_banner ? (
                                        <Image
                                            src={service.service_banner}
                                            alt={service.name}
                                            fill
                                            priority
                                            sizes="(max-width: 1024px) 100vw, 45vw"
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-primary/10 to-background" />
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                                        <div className="flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 backdrop-blur-md">
                                            <RiTimeFill className="size-3.5 text-primary" />
                                            <span className="text-[11px] font-semibold text-white">
                                                Ready in {SiteConfig.responseTime}
                                            </span>
                                        </div>
                                        <div className="flex size-10 items-center justify-center rounded-full bg-primary shadow-lg shadow-primary/40">
                                            <RiToolsFill className="size-4.5 text-primary-foreground" />
                                        </div>
                                    </div>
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

            {/* ================= FEATURES + WHY CHOOSE US ================= */}
            <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                        {/* Features */}
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5">
                                <RiSparklingFill className="size-3.5 text-primary" />
                                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                                    What&apos;s included
                                </span>
                            </div>
                            <h2 className="mt-5 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                                Key features of our {service.name}
                            </h2>
                            <ul className="mt-8 space-y-4">
                                {service.features.map((feature, i) => (
                                    <li
                                        key={i}
                                        className="flex items-start gap-3"
                                    >
                                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                                            <RiCheckLine className="size-3 text-primary" />
                                        </span>
                                        <span className="text-sm leading-relaxed text-foreground sm:text-base">
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Why choose us */}
                        {service.whyChooseUs && (
                            <div>
                                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5">
                                    <RiShieldCheckFill className="size-3.5 text-primary" />
                                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                                        Why choose us
                                    </span>
                                </div>
                                <h2 className="mt-5 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                                    {service.whyChooseUs.heading}
                                </h2>
                                <ul className="mt-8 space-y-4">
                                    {service.whyChooseUs.points.map((point, i) => (
                                        <li
                                            key={i}
                                            className="flex items-start gap-3"
                                        >
                                            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                                                <RiCheckDoubleLine className="size-3 text-primary" />
                                            </span>
                                            <span className="text-sm leading-relaxed text-foreground sm:text-base">
                                                {point}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* ================= WARNING SIGNS ================= */}
            {service.problemSignsSection && (
                <section className="relative overflow-hidden border-y border-border bg-secondary/30 py-16 sm:py-20 lg:py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl text-center">
                            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5">
                                <RiAlertFill className="size-3.5 text-primary" />
                                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                                    Warning signs
                                </span>
                            </div>
                            <h2 className="mt-5 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                                {service.problemSignsSection.heading}
                            </h2>
                            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                                {service.problemSignsSection.description}
                            </p>
                        </div>

                        <ul className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
                            {service.problemSignsSection.signs.map((sign, i) => (
                                <li
                                    key={i}
                                    className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
                                >
                                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/15">
                                        <RiAlertFill className="size-3 text-primary" />
                                    </span>
                                    <span className="text-sm leading-relaxed text-foreground">
                                        {sign}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            {/* ================= PROCESS ================= */}
            {service.ourProcess && (
                <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl text-center">
                            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5">
                                <RiCustomerService2Fill className="size-3.5 text-primary" />
                                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                                    Our process
                                </span>
                            </div>
                            <h2 className="mt-5 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                                {service.ourProcess.heading}
                            </h2>
                        </div>

                        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
                            {service.ourProcess.steps.map((step, i) => (
                                <li
                                    key={i}
                                    className="relative rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="font-mono text-2xl font-bold text-primary/30">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
                                            <RiCheckLine className="size-4 text-primary" />
                                        </span>
                                    </div>
                                    <h3 className="mt-4 text-sm font-semibold leading-tight text-foreground">
                                        {step.title}
                                    </h3>
                                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                                        {step.description}
                                    </p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>
            )}

            {/* ================= TOOLS / PRODUCTS ================= */}
            {service.toolsOrProducts && (
                <section className="relative overflow-hidden border-y border-border bg-secondary/30 py-16 sm:py-20 lg:py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mx-auto max-w-3xl text-center">
                            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5">
                                <RiToolsFill className="size-3.5 text-primary" />
                                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                                    Parts & equipment
                                </span>
                            </div>
                            <h2 className="mt-5 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                                {service.toolsOrProducts.heading}
                            </h2>

                            <ul className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
                                {service.toolsOrProducts.brands.map((brand, i) => (
                                    <li
                                        key={i}
                                        className="flex items-center gap-3 rounded-xl border border-border bg-card p-4"
                                    >
                                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                                            <RiShieldCheckFill className="size-4 text-primary" />
                                        </span>
                                        <span className="text-left text-sm font-medium text-foreground">
                                            {brand}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            {service.toolsOrProducts.note && (
                                <p className="mx-auto mt-8 max-w-2xl text-sm italic leading-relaxed text-muted-foreground">
                                    {service.toolsOrProducts.note}
                                </p>
                            )}
                        </div>
                    </div>
                </section>
            )}

            {/* ================= CTA BANNER ================= */}
            {service.ctaSection && (
                <section className="relative overflow-hidden py-16 sm:py-20">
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
                                <h2 className="mt-6 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                                    {service.ctaSection.heading}
                                </h2>
                                <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                                    {service.ctaSection.description}
                                </p>
                                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                                    <Link
                                        href={SiteConfig.numberCallLink}
                                        className="group inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
                                    >
                                        <RiPhoneLine className="size-4.5" />
                                        {service.ctaSection.buttonText}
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
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* ================= FAQ ================= */}
            {service.faq && service.faq.length > 0 && (
                <section className="relative overflow-hidden border-y border-border bg-secondary/30 py-16 sm:py-20 lg:py-24">
                    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5">
                                <RiQuestionLine className="size-3.5 text-primary" />
                                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                                    FAQ
                                </span>
                            </div>
                            <h2 className="mt-5 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                                Frequently asked questions
                            </h2>
                        </div>

                        <div className="mt-10 space-y-3">
                            {service.faq.map((item, i) => (
                                <details
                                    key={i}
                                    className="group rounded-2xl border border-border bg-card transition-colors open:border-primary/30"
                                >
                                    <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-foreground marker:hidden [&::-webkit-details-marker]:hidden">
                                        <span className="flex items-start gap-3">
                                            <RiQuestionLine className="mt-0.5 size-4 shrink-0 text-primary" />
                                            {item.question}
                                        </span>
                                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-border bg-background text-primary transition-transform group-open:rotate-45">
                                            <span className="text-base leading-none">
                                                +
                                            </span>
                                        </span>
                                    </summary>
                                    <div className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                                        {item.answer}
                                    </div>
                                </details>
                            ))}
                        </div>

                        <div className="mt-10 rounded-2xl border border-border bg-card p-5 text-center">
                            <p className="text-sm text-muted-foreground">
                                Still have questions?{" "}
                                <Link
                                    href={SiteConfig.numberCallLink}
                                    className="font-semibold text-primary underline-offset-4 hover:underline"
                                >
                                    Call us directly
                                </Link>{" "}
                                — we&apos;re online 24/7.
                            </p>
                        </div>
                    </div>
                </section>
            )}

            {/* ================= RELATED SERVICES ================= */}
            {related.length > 0 && (
                <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
                            <div className="max-w-2xl">
                                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5">
                                    <RiSparklingFill className="size-3.5 text-primary" />
                                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                                        More services
                                    </span>
                                </div>
                                <h2 className="mt-5 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                                    Other services we offer
                                </h2>
                            </div>
                            <Link
                                href="/services"
                                className="group hidden shrink-0 items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 sm:inline-flex"
                            >
                                View All Services
                                <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                        </div>

                        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                            {related.map((item, index) => (
                                <ServiceCard
                                    key={item.slug}
                                    name={item.name}
                                    slug={item.slug}
                                    features={item.features}
                                    image={item.service_banner}
                                    intro={item.intro}
                                    index={index}
                                    variant="default"
                                />
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}