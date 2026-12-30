import { ProjectCard } from "@/components/Shared/Card/ProjectCard";
import { projectData } from "@/data/ProjectData";
import { RiArrowRightLine, RiToolsFill } from "@remixicon/react";
import Link from "next/link";

interface RecentWorksSectionProps {
    limit?: number;
}

export function RecentWorksSection({ limit = 8 }: RecentWorksSectionProps) {
    const featuredProjects = projectData.slice(0, limit);

    return (
        <section
            id="recent-works"
            className="relative overflow-hidden bg-background py-16 sm:py-20 lg:py-24"
        >
            {/* Background atmosphere */}
            <div className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary/[0.05] blur-[120px]" />
                <div
                    className="absolute inset-0 opacity-[0.025]"
                    style={{
                        backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
                        backgroundSize: "64px 64px",
                        maskImage:
                            "radial-gradient(ellipse 70% 50% at 50% 30%, black 10%, transparent 70%)",
                        WebkitMaskImage:
                            "radial-gradient(ellipse 70% 50% at 50% 30%, black 10%, transparent 70%)",
                    }}
                />
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* ============ HEADER ============ */}
                <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                    <div className="max-w-2xl">
                        {/* Eyebrow */}
                        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 backdrop-blur-sm">
                            <RiToolsFill className="size-3.5 text-primary" />
                            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                                Our Recent Works
                            </span>
                        </div>

                        {/* Title */}
                        <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            On-Site Repairs Across Doha &amp; Qatar
                        </h2>

                        {/* Subtitle */}
                        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                            From West Bay office towers to villas in Al Waab and roadside
                            emergencies — real mobile repairs completed by our certified
                            mechanics.
                        </p>
                    </div>

                    {/* Desktop CTA */}
                    <Link
                        href="/projects"
                        className="group hidden shrink-0 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 md:inline-flex"
                    >
                        View All Projects
                        <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                </div>

                {/* ============ GRID — 4 cols on desktop ============ */}
                <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                    {featuredProjects.map((project, index) => (
                        <ProjectCard
                            key={project.slug}
                            project={project}
                            index={index}
                            priority={index < 4}
                        />
                    ))}
                </div>

                {/* Mobile CTA */}
                <div className="mt-10 flex justify-center md:hidden">
                    <Link
                        href="/projects"
                        className="group inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
                    >
                        View All Projects
                        <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                </div>
            </div>
        </section>
    );
}