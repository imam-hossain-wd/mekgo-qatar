import Link from "next/link";
import {
    RiPhoneLine,
    RiWhatsappLine,
    RiArrowRightLine,
    RiFlashlightFill,
} from "@remixicon/react";
import { SiteConfig } from "@/config/siteConfig";

export function EmergencyCTA() {
    return (
        <section className="relative overflow-hidden py-20 sm:py-28">
            {/* Background */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,oklch(0.514_0.222_16.935/0.12),transparent_70%)]"
            />

            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-card p-8 text-center shadow-2xl shadow-primary/10 sm:p-12">
                    {/* Decorative corner glow */}
                    <div
                        aria-hidden
                        className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-primary/10 blur-3xl"
                    />

                    <div className="relative">
                        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary/10">
                            <RiFlashlightFill className="size-7 text-primary" />
                        </div>

                        <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Don't wait for a tow truck
                        </h2>
                        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
                            A certified mechanic can be at your location in as little as{" "}
                            <strong className="font-medium text-foreground">
                                10 minutes
                            </strong>
                            . Call now and get back on the road.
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
    );
}