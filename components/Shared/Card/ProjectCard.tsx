
import { RiArrowUpBoxFill, RiArrowUpBoxLine } from "@remixicon/react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

export interface ProjectItem {
    name: string;
    title: string;
    description: string;
    image: StaticImageData | string;
    slug: string;
}

interface ProjectCardProps {
    project: ProjectItem;
    priority?: boolean;
    index?: number;
}

export function ProjectCard({
    project,
    priority = false,
    index = 0,
}: ProjectCardProps) {
    return (
        <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 ease-out hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_20px_50px_-15px] hover:shadow-primary/15">
            {/* ============ IMAGE ============ */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    priority={priority}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />

                {/* Top-right: live dot */}
                <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-2.5 py-1 backdrop-blur-md">
                    <span className="relative flex size-1.5">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/80" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-white">
                        On-Site
                    </span>
                </span>

                {/* Hover-reveal action circle */}
                <span
                    aria-hidden
                    className="absolute bottom-3 right-3 flex size-9 translate-y-2 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 shadow-lg shadow-primary/40 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                >
                    <RiArrowUpBoxLine className="size-4" />
                </span>
            </div>

            {/* ============ CONTENT ============ */}
            <div className="flex flex-1 flex-col p-4">
                {/* Title */}
                <h3 className="line-clamp-2 text-base font-bold leading-tight tracking-tight text-foreground transition-colors group-hover:text-primary">
                    {project.title}
                </h3>

                {/* Description */}
                <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-muted-foreground">
                    {project.description}
                </p>

                {/* Footer row */}
                <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary transition-colors">
                        View Details
                    </span>
                    <RiArrowUpBoxFill className="size-3.5 text-muted-foreground transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                </div>
            </div>

            {/* Whole card clickable */}
            <Link
                href={`/projects/${project.slug}`}
                aria-label={`View ${project.title}`}
                className="absolute inset-0 z-10"
                tabIndex={-1}
            />
        </article>
    );
}