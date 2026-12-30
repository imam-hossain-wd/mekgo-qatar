import Link from "next/link";
import Image from "next/image";
import {
    RiArrowRightLine,
    RiArrowRightUpLine,
    RiTimeFill,
    RiShieldCheckFill,
    RiCheckLine,
} from "@remixicon/react";
import { cn } from "@/lib/utils";
import { ServiceCardProps } from "@/types/card";

interface ExtendedServiceCardProps extends ServiceCardProps {
    variant?: "default" | "featured";
}

export function ServiceCard({
    name,
    slug,
    features = [],
    image,
    intro,
    className,
    index = 0,
    variant = "default",
}: ExtendedServiceCardProps) {
    const displayFeatures = features.slice(0, 2);
    const description =
        intro?.content?.split(".")[0]?.slice(0, 95)?.trim() + "…";
    const isFeatured = variant === "featured";

    return (
        <article
            className={cn(
                "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card",
                "transition-all duration-500 ease-out",
                "hover:-translate-y-1 hover:border-primary/40",
                "hover:shadow-[0_20px_50px_-15px] hover:shadow-primary/15",
                isFeatured && "sm:col-span-1",
                className
            )}
        >
            {/* ============ IMAGE ============ */}
            <div
                className={cn(
                    "relative w-full overflow-hidden bg-muted",
                    isFeatured ? "aspect-[16/10]" : "aspect-[4/3]"
                )}
            >
                {image ? (
                    <Image
                        src={image}
                        alt={`${name} in ${"Dubai"}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                    />
                ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/5 to-background" />
                )}

                {/* Subtle bottom gradient for badge legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Top-left: live availability pill */}
                <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 backdrop-blur-md">
                    <span className="relative flex size-1.5">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/80" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-white">
                        Same Day
                    </span>
                </div>

                {/* Bottom-left: service number — subtle */}
                <span className="absolute bottom-3 left-3 font-mono text-[10px] font-bold tracking-wider text-white/60">
                    /{String(index + 1).padStart(2, "0")}
                </span>
            </div>

            {/* ============ CONTENT ============ */}
            <div className="flex flex-1 flex-col p-5">
                {/* Title */}
                <h3 className="text-base font-bold leading-tight tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-lg">
                    {name}
                </h3>

                {/* Description */}
                {description && (
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {description}
                    </p>
                )}

                {/* Feature chips — compact, scannable */}
                {displayFeatures.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                        {displayFeatures.map((feature, i) => (
                            <li
                                key={i}
                                className="inline-flex max-w-full items-center gap-1 rounded-md bg-secondary/60 px-2 py-1 text-[10px] font-medium text-foreground/80"
                            >
                                <RiCheckLine className="size-2.5 shrink-0 text-primary" />
                                <span className="truncate">{feature}</span>
                            </li>
                        ))}
                    </ul>
                )}

                {/* Spacer */}
                <div className="flex-1 py-3" />

                {/* ============ FOOTER ROW ============ */}
                <div className="flex items-center justify-between border-t border-border pt-3">
                    {/* Meta */}
                    <div className="flex items-center gap-2.5">
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-muted-foreground">
                            <RiTimeFill className="size-3 text-primary" />
                            5–30 min
                        </span>
                        <span className="text-border">·</span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-muted-foreground">
                            <RiShieldCheckFill className="size-3 text-primary" />
                            Warranty
                        </span>
                    </div>

                    {/* CTA circle */}
                    <Link
                        href={`/services/${slug}`}
                        aria-label={`View ${name} details`}
                        className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary/40"
                    >
                        <RiArrowRightUpLine className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                </div>

                {/* Make entire card clickable — invisible overlay */}
                <Link
                    href={`/services/${slug}`}
                    aria-label={`View ${name}`}
                    className="absolute inset-0 z-10"
                    tabIndex={-1}
                />
            </div>
        </article>
    );
}