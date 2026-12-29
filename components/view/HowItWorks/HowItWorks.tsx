import {
    RiPhoneLine,
    RiMapPinLine,
    RiToolsLine,
    RiCheckDoubleLine,
} from "@remixicon/react";

const steps = [
    {
        number: "01",
        icon: RiPhoneLine,
        title: "Call or WhatsApp",
        description:
            "Tell us your location and what's wrong. Our dispatcher confirms your booking instantly.",
    },
    {
        number: "02",
        icon: RiMapPinLine,
        title: "We come to you",
        description:
            "A certified mechanic arrives at your location in 10–30 minutes with the tools and parts needed.",
    },
    {
        number: "03",
        icon: RiToolsLine,
        title: "Diagnose & fix",
        description:
            "We diagnose on-site, quote upfront, and complete 90% of repairs during the same visit.",
    },
];

export function HowItWorks() {
    return (
        <section className="relative py-10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                        How it works
                    </p>
                    <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                        From breakdown to fixed — in three steps
                    </h2>
                </div>

                <div className="mt-14 grid gap-8 md:grid-cols-3">
                    {steps.map(({ number, icon: Icon, title, description }, index) => (
                        <div key={number} className="relative">
                            {/* Connector line */}
                            {index < steps.length - 1 && (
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
                    ))}
                </div>

                {/* Guarantee strip */}
                <div className="mt-14 flex flex-wrap items-center justify-center gap-6 rounded-2xl border border-border bg-secondary/30 px-6 py-5">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <RiCheckDoubleLine className="size-4 text-primary" />
                        No appointment needed
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <RiCheckDoubleLine className="size-4 text-primary" />
                        Warranty on all repairs
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <RiCheckDoubleLine className="size-4 text-primary" />
                        24/7/365 availability
                    </div>
                </div>
            </div>
        </section>
    );
}