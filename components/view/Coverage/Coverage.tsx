import Link from "next/link";
import { RiMapPinLine, RiArrowRightLine } from "@remixicon/react";
import { SiteConfig } from "@/config/siteConfig";


export function Coverage() {
    const areas = SiteConfig.serviceAreas;

    return (
        <section className="relative py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                        Coverage
                    </p>
                    <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                        Serving {SiteConfig.city} & beyond
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Fast mobile dispatch across {areas.length}+ neighborhoods. If
                        you're nearby, we'll be there.
                    </p>
                </div>

                {/* Area pills */}
                <div className="mt-12 flex flex-wrap justify-center gap-2.5">
                    {areas.map(({ name, slug }) => (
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
    );
}