import type { Metadata } from "next";
import Link from "next/link";
import {
    RiArrowRightLine,
    RiPhoneLine,
    RiWhatsappLine,
    RiMailLine,
    RiMapPinLine,
    RiTimeLine,
    RiShieldCheckFill,
    RiCheckDoubleLine,
    RiFlashlightFill,
    RiCustomerService2Fill,
    RiToolsLine,
    RiSendPlaneLine,
    RiQuestionLine,
    RiCalendarCheckLine,
    RiStarFill,
    RiDoubleQuotesL,
} from "@remixicon/react";
import { SiteConfig } from "@/config/siteConfig";
import { ContactForm } from "@/components/Form/ContactForm";


/* ============================================================
   METADATA
   ============================================================ */
export const metadata: Metadata = {
    title: `Contact Us | ${SiteConfig.brandName}`,
    description: `Contact ${SiteConfig.brandName} for 24/7 doorstep car repair across ${SiteConfig.city}, ${SiteConfig.country}. Call, WhatsApp, or send a message — response in ${SiteConfig.responseTime}.`,
    openGraph: {
        title: `Contact ${SiteConfig.brandName}`,
        description: `24/7 mobile car repair in ${SiteConfig.city}. Call now for instant dispatch.`,
        url: `${SiteConfig.url}/contact`,
    },
};

/* ============================================================
   DATA
   ============================================================ */

const contactChannels = [
    {
        icon: RiPhoneLine,
        label: "Call for instant dispatch",
        value: SiteConfig.displayNumber,
        href: SiteConfig.numberCallLink,
        description: "Fastest way to get a mechanic on the road",
        accent: true,
    },
    {
        icon: RiWhatsappLine,
        label: "WhatsApp us",
        value: "Chat with our team",
        href: SiteConfig.whatsappCallLink,
        description: "Send your location + issue, we reply instantly",
        accent: false,
        external: true,
    },
    {
        icon: RiMailLine,
        label: "Email",
        value: SiteConfig.email,
        href: `mailto:${SiteConfig.email}`,
        description: "For quotes, partnerships, and non-urgent inquiries",
        accent: false,
    },
    {
        icon: RiMapPinLine,
        label: "Based in",
        value: `${SiteConfig.city}, ${SiteConfig.country}`,
        href: SiteConfig.GMB.mapsLink || "#coverage",
        description: `Serving ${SiteConfig.serviceAreas.length}+ neighborhoods`,
        accent: false,
    },
];

const quickAnswers = [
    {
        icon: RiTimeLine,
        title: "Response time",
        value: SiteConfig.responseTime,
        description: "Average dispatch across most service areas.",
    },
    {
        icon: RiShieldCheckFill,
        title: "Availability",
        value: "24/7/365",
        description: "Including weekends and public holidays.",
    },
    {
        icon: RiToolsLine,
        title: "Service type",
        value: "100% mobile",
        description: "We come to your driveway, office, or roadside.",
    },
];

const faqs = [
    {
        q: "How fast can a mechanic reach me?",
        a: `Typical response is ${SiteConfig.responseTime}, depending on your location within ${SiteConfig.city}. Call or WhatsApp and we'll confirm your exact ETA.`,
    },
    {
        q: "Do you need an appointment?",
        a: "No — we operate 24/7 and dispatch on demand. Just call when you need help and we'll route the nearest available mechanic.",
    },
    {
        q: "What should I tell you when I call?",
        a: "Your exact location, the vehicle's make and model, and a short description of the problem. That's enough for us to send the right mechanic with the right parts.",
    },
    {
        q: "Do you charge a call-out fee?",
        a: "We quote every job upfront before we start work — including any visit fee — so there are no surprises. You approve the price before we proceed.",
    },
    {
        q: "Can you fix my car on the spot?",
        a: "About 90% of repairs are completed on-site during the same visit. If a part needs to be ordered, we'll tell you immediately and schedule a follow-up.",
    },
    {
        q: "Which areas do you cover?",
        a: `We serve ${SiteConfig.serviceAreas.length}+ neighborhoods across ${SiteConfig.city}. Check our Areas We Serve page or call us to confirm your exact location.`,
    },
];

const dispatchSteps = [
    {
        number: "01",
        icon: RiPhoneLine,
        title: "You call or message",
        description:
            "Tell us your location and what's wrong. Our dispatcher confirms your booking instantly.",
    },
    {
        number: "02",
        icon: RiToolsLine,
        title: "We dispatch a mechanic",
        description: `The nearest certified mechanic heads your way — typically within ${SiteConfig.responseTime}.`,
    },
    {
        number: "03",
        icon: RiCheckDoubleLine,
        title: "Diagnosed & fixed",
        description:
            "On-site diagnosis, upfront quote, and 90% of repairs completed during the same visit.",
    },
];

/* ============================================================
   PAGE
   ============================================================ */

export default function ContactPage() {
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

                <div className="mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 lg:px-8 lg:pt-28 lg:pb-24">
                    <div className="mx-auto max-w-3xl text-center">
                        {/* Eyebrow */}
                        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-xs font-medium tracking-wide text-primary">
                            <span className="relative flex size-2">
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                                <span className="relative inline-flex size-2 rounded-full bg-primary" />
                            </span>
                            We&apos;re online now · {SiteConfig.city}
                        </div>

                        {/* H1 */}
                        <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.05]">
                            Get help in{" "}
                            <span className="text-primary">minutes</span>, not hours
                        </h1>

                        {/* Subhead */}
                        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                            Call, WhatsApp, or send a message — a certified{" "}
                            {SiteConfig.brandName} mechanic will be dispatched to your
                            location in {SiteConfig.responseTime}.
                        </p>

                        {/* Primary CTAs */}
                        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                            <Link
                                href={SiteConfig.numberCallLink}
                                className="group inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
                            >
                                <RiPhoneLine className="size-4.5" />
                                Call {SiteConfig.displayNumber}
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
                                No appointment needed
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <RiCheckDoubleLine className="size-3.5 text-primary" />
                                Upfront pricing
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <RiCheckDoubleLine className="size-3.5 text-primary" />
                                Warranty included
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= QUICK ANSWERS ================= */}
            <section className="border-b border-border bg-secondary/30">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="grid gap-8 md:grid-cols-3">
                        {quickAnswers.map(({ icon: Icon, title, value, description }) => (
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

            {/* ================= CONTACT CHANNELS + FORM ================= */}
            <section className="relative py-20 sm:py-28">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                        {/* Left: channels */}
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                                Reach us
                            </p>
                            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                                Pick the channel that suits you
                            </h2>
                            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                                Emergencies? Call. Quick questions? WhatsApp. Detailed
                                inquiry? Email or the form. We respond to every one.
                            </p>

                            <ul className="mt-8 space-y-3">
                                {contactChannels.map(
                                    ({
                                        icon: Icon,
                                        label,
                                        value,
                                        href,
                                        description,
                                        accent,
                                        external,
                                    }) => (
                                        <li key={label}>
                                            <Link
                                                href={href}
                                                target={external ? "_blank" : undefined}
                                                rel={external ? "noopener noreferrer" : undefined}
                                                className={[
                                                    "group flex items-start gap-4 rounded-2xl border p-4 transition-all",
                                                    accent
                                                        ? "border-primary/30 bg-primary/5 hover:border-primary/50 hover:bg-primary/10"
                                                        : "border-border bg-card hover:border-primary/40 hover:bg-secondary/50",
                                                ].join(" ")}
                                            >
                                                <div
                                                    className={[
                                                        "flex size-11 shrink-0 items-center justify-center rounded-xl",
                                                        accent
                                                            ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                                                            : "bg-primary/10",
                                                    ].join(" ")}
                                                >
                                                    <Icon
                                                        className={
                                                            accent
                                                                ? "size-5 text-primary-foreground"
                                                                : "size-5 text-primary"
                                                        }
                                                    />
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                                        {label}
                                                    </p>
                                                    <p className="mt-0.5 truncate text-base font-semibold text-foreground">
                                                        {value}
                                                    </p>
                                                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                                        {description}
                                                    </p>
                                                </div>
                                                <RiArrowRightLine className="mt-3 size-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
                                            </Link>
                                        </li>
                                    ),
                                )}
                            </ul>

                            {/* Operating hours card */}
                            <div className="mt-6 rounded-2xl border border-border bg-card p-5">
                                <div className="flex items-center gap-2">
                                    <RiCalendarCheckLine className="size-4.5 text-primary" />
                                    <p className="text-sm font-semibold text-foreground">
                                        Operating hours
                                    </p>
                                </div>
                                <ul className="mt-4 space-y-2">
                                    {SiteConfig.operatingHours.map(({ day, hours }) => (
                                        <li
                                            key={day}
                                            className="flex items-center justify-between text-sm"
                                        >
                                            <span className="text-muted-foreground">
                                                {day}
                                            </span>
                                            <span className="font-mono text-xs font-semibold text-primary">
                                                {hours}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Right: form */}
                        <div className="relative">
                            {/* Decorative glow */}
                            <div
                                aria-hidden
                                className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_center,oklch(0.514_0.222_16.935/0.08),transparent_70%)]"
                            />

                            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-black/5">
                                {/* Form header */}
                                <div className="flex items-center justify-between border-b border-border bg-secondary/50 px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <span className="size-2.5 rounded-full bg-primary" />
                                        <span className="text-sm font-semibold text-foreground">
                                            Send a message
                                        </span>
                                    </div>
                                    <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                                        Replies in ~15 min
                                    </span>
                                </div>

                                {/* Form body */}
                                <div className="p-6">
                                    <ContactForm />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= DISPATCH PROCESS ================= */}
            <section className="relative overflow-hidden bg-secondary/30 py-20 sm:py-28">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                            What happens next
                        </p>
                        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            From call to fixed — in three steps
                        </h2>
                    </div>

                    <div className="mt-14 grid gap-8 md:grid-cols-3">
                        {dispatchSteps.map(
                            ({ number, icon: Icon, title, description }, index) => (
                                <div key={number} className="relative">
                                    {index < dispatchSteps.length - 1 && (
                                        <div
                                            aria-hidden
                                            className="absolute top-8 left-[calc(50%+2rem)] hidden h-px w-[calc(100%-4rem)] bg-gradient-to-r from-primary/30 to-transparent md:block"
                                        />
                                    )}
                                    <div className="text-center">
                                        <div className="relative mx-auto flex size-16 items-center justify-center rounded-2xl border border-border bg-card shadow-sm">
                                            <Icon className="size-7 text-primary" />
                                            <span className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-primary font-mono text-[10px] font-bold text-primary-foreground">
                                                {number}
                                            </span>
                                        </div>
                                        <h3 className="mt-5 text-lg font-semibold text-foreground">
                                            {title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                            {description}
                                        </p>
                                    </div>
                                </div>
                            ),
                        )}
                    </div>
                </div>
            </section>

            {/* ================= COVERAGE ================= */}
            <section id="coverage" className="relative py-20 sm:py-28">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                            Coverage
                        </p>
                        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            We serve {SiteConfig.serviceAreas.length}+ areas across{" "}
                            {SiteConfig.city}
                        </h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            Not sure if we cover your location? Call us — if you&apos;re
                            nearby, we&apos;ll be there.
                        </p>
                    </div>

                    <div className="mt-12 flex flex-wrap justify-center gap-2.5">
                        {SiteConfig.serviceAreas.slice(0, 12).map(({ name, slug }) => (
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
                            View all {SiteConfig.serviceAreas.length} service areas
                            <RiArrowRightLine className="size-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ================= FAQ ================= */}
            <section className="relative overflow-hidden bg-secondary/30 py-20 sm:py-28">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                            FAQ
                        </p>
                        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Questions? We&apos;ve got answers.
                        </h2>
                    </div>

                    <div className="mt-12 space-y-3">
                        {faqs.map(({ q, a }) => (
                            <details
                                key={q}
                                className="group rounded-2xl border border-border bg-card transition-colors open:border-primary/30"
                            >
                                <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-foreground marker:hidden [&::-webkit-details-marker]:hidden">
                                    <span className="flex items-start gap-3">
                                        <RiQuestionLine className="mt-0.5 size-4 shrink-0 text-primary" />
                                        {q}
                                    </span>
                                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-border bg-background text-primary transition-transform group-open:rotate-45">
                                        <span className="text-base leading-none">+</span>
                                    </span>
                                </summary>
                                <div className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                                    {a}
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
                                Don&apos;t wait. We&apos;re already on the way.
                            </h2>
                            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
                                One call puts a certified mechanic at your location in as
                                little as{" "}
                                <strong className="font-medium text-foreground">
                                    10 minutes
                                </strong>
                                .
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