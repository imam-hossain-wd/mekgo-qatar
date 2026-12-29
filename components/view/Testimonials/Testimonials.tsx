import { RiStarFill, RiDoubleQuotesL } from "@remixicon/react";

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

export function Testimonials() {
    return (
        <section className="relative overflow-hidden bg-secondary/30 py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                        Customer stories
                    </p>
                    <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                        Trusted by drivers across Qatar
                    </h2>
                    <div className="mt-4 flex items-center justify-center gap-2">
                        <div className="flex items-center gap-0.5 text-primary">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <RiStarFill key={i} className="size-4" />
                            ))}
                        </div>
                        <span className="text-sm font-semibold text-foreground">4.9</span>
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
    );
}