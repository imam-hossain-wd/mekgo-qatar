import {
    RiShieldCheckFill,
    RiToolsLine,
    RiMoneyDollarCircleFill,
    RiTimeLine,
    RiLeafLine,
    RiCustomerService2Fill,
} from "@remixicon/react";

const features = [
    {
        icon: RiShieldCheckFill,
        title: "ASE-certified mechanics",
        description: "10+ years of experience on every visit — no rookies, ever.",
    },
    {
        icon: RiToolsLine,
        title: "Genuine parts only",
        description: "We source OEM-grade parts with warranty, never cheap knockoffs.",
    },
    {
        icon: RiMoneyDollarCircleFill,
        title: "Transparent pricing",
        description: "Upfront quote before we touch a bolt. No hidden charges, no surprises.",
    },
    {
        icon: RiTimeLine,
        title: "Rapid response",
        description: "5–15 minute arrival in most areas. We know car trouble can't wait.",
    },
    {
        icon: RiLeafLine,
        title: "Eco-friendly operations",
        description: "Responsible disposal of oil, batteries, and parts at every job.",
    },
    {
        icon: RiCustomerService2Fill,
        title: "Customer-first philosophy",
        description: "Real humans answer. No phone trees, no bots, no runaround.",
    },
];

export function WhyMekgo() {
    return (
        <section className="relative overflow-hidden bg-secondary/30 py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                    {/* Left: sticky header */}
                    <div className="lg:sticky lg:top-24">
                        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                            Why Mekgo
                        </p>
                        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Not just a mechanic. Your rescue team.
                        </h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            We built Mekgo around one idea: when your car fails, you need
                            help fast and you need it honest. Everything we do serves that.
                        </p>

                        <div className="mt-8 rounded-2xl border border-border bg-card p-6">
                            <p className="font-mono text-4xl font-bold text-primary">
                                90%
                            </p>
                            <p className="mt-1 text-sm font-medium text-foreground">
                                of repairs completed on-site
                            </p>
                            <p className="mt-2 text-sm text-muted-foreground">
                                No tow truck. No garage visit. No days without a car.
                            </p>
                        </div>
                    </div>

                    {/* Right: feature grid */}
                    <div className="grid gap-5 sm:grid-cols-2">
                        {features.map(({ icon: Icon, title, description }) => (
                            <div
                                key={title}
                                className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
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
            </div>
        </section>
    );
}