import Link from "next/link";
import Image, { StaticImageData } from "next/image";
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiPhoneLine,
  RiWhatsappLine,
  RiMapPinLine,
  RiFlashlightFill,
  RiCheckDoubleLine,
  RiToolsFill,
  RiStarFill,
  RiSparklingFill,
  RiCalendarCheckLine,
} from "@remixicon/react";
import { SiteConfig } from "@/config/siteConfig";
import { ProjectCard } from "@/components/Shared/Card/ProjectCard";

export interface ProjectItem {
  name: string;
  title: string;
  description: string;
  image: StaticImageData | string;
  slug: string;
}

interface ProjectDetailViewProps {
  project: ProjectItem;
  projectNumber: number;
  totalProjects: number;
  relatedProjects: ProjectItem[];
}

export default function ProjectDetailPage({
  project,
  projectNumber,
  totalProjects,
  relatedProjects,
}: ProjectDetailViewProps) {
  return (
    <main className="relative isolate">
      {/* ================= BREADCRUMB ================= */}
      <div className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-muted-foreground"
          >
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <span className="text-border">/</span>
            <Link
              href="/projects"
              className="transition-colors hover:text-primary"
            >
              Projects
            </Link>
            <span className="text-border">/</span>
            <span className="truncate font-medium text-foreground">
              {project.title}
            </span>
          </nav>
        </div>
      </div>

      {/* ================= HERO IMAGE ================= */}
      <section className="relative overflow-hidden bg-background">
        <div className="mx-auto max-w-7xl px-4 pt-8 pb-6 sm:px-6 sm:pt-10 lg:px-8 lg:pt-12">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <RiArrowLeftLine className="size-4 transition-transform group-hover:-translate-x-0.5" />
            Back to all projects
          </Link>

          <div className="relative mt-5 overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-black/5">
            <div className="relative aspect-[16/9] w-full sm:aspect-[16/8] lg:aspect-[16/7]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1280px"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              {/* Top-left: category badge */}
              <div className="absolute left-4 top-4 sm:left-6 sm:top-6">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
                  <RiToolsFill className="size-3.5 text-primary" />
                  {project.name}
                </span>
              </div>

              {/* Top-right: live badge */}
              <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 backdrop-blur-md">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/80" />
                    <span className="relative inline-flex size-2 rounded-full bg-primary" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-white">
                    Completed On-Site
                  </span>
                </span>
              </div>

              {/* Bottom-left: project number */}
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
                <span className="font-mono text-xs font-bold tracking-wider text-white/80">
                  Project / {String(projectNumber).padStart(2, "0")} of{" "}
                  {String(totalProjects).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TITLE + DESCRIPTION ================= */}
      <section className="relative overflow-hidden bg-background pb-16 sm:pb-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-14">
            {/* LEFT: MAIN CONTENT */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5">
                <RiSparklingFill className="size-3.5 text-primary" />
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {project.name}
                </span>
              </div>

              <h1 className="mt-5 text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {project.title}
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6">
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5 text-primary">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <RiStarFill key={i} className="size-3.5" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-foreground">
                    4.9
                  </span>
                  <span className="text-xs text-muted-foreground">
                    · 1,200+ repairs
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <RiMapPinLine className="size-3.5 text-primary" />
                  Served in {SiteConfig.city}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <RiCalendarCheckLine className="size-3.5 text-primary" />
                  Completed on-site
                </div>
              </div>
            </div>

            {/* RIGHT: SIDEBAR CTA CARD */}
            <aside className="lg:sticky lg:top-24 lg:h-fit">
              <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-card p-6 shadow-xl shadow-primary/5">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-20 -right-20 size-40 rounded-full bg-primary/10 blur-3xl"
                />

                <div className="relative">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10">
                    <RiFlashlightFill className="size-6 text-primary" />
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    Need the same fix?
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Our certified mechanics can be at your location in{" "}
                    <strong className="font-medium text-foreground">
                      {SiteConfig.responseTime}
                    </strong>
                    . Upfront pricing — no hidden charges.
                  </p>

                  <ul className="mt-4 space-y-2">
                    {[
                      "No tow truck needed",
                      "Genuine parts + warranty",
                      "Available 24/7",
                    ].map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2 text-xs text-muted-foreground"
                      >
                        <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/15">
                          <RiCheckDoubleLine className="size-2.5 text-primary" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 space-y-2">
                    <Link
                      href={SiteConfig.numberCallLink}
                      className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
                    >
                      <RiPhoneLine className="size-4" />
                      Call for dispatch
                      <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    <Link
                      href={SiteConfig.whatsappCallLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                    >
                      <RiWhatsappLine className="size-4 text-[#25D366]" />
                      WhatsApp
                    </Link>
                  </div>

                  <p className="mt-3 text-center text-[11px] text-muted-foreground">
                    Available 24/7 · No appointment needed
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ================= RELATED PROJECTS ================= */}
      <section className="relative overflow-hidden border-t border-border bg-secondary/30 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5">
                <RiSparklingFill className="size-3.5 text-primary" />
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  More work
                </span>
              </div>
              <h2 className="mt-5 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                Other recent projects
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Explore more real repairs completed on-site by our certified
                mechanics across {SiteConfig.city}.
              </p>
            </div>

            <Link
              href="/projects"
              className="group hidden shrink-0 items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 sm:inline-flex"
            >
              View All Projects
              <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {relatedProjects.map((item, index) => (
              <ProjectCard
                key={item.slug}
                project={item}
                index={index}
                priority={index < 2}
              />
            ))}
          </div>

          <div className="mt-10 flex justify-center sm:hidden">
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

      {/* ================= FINAL CTA ================= */}
      <section className="relative overflow-hidden py-20 sm:py-24">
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

              <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Have a similar issue?
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
                One call puts a certified mechanic at your location in as little
                as{" "}
                <strong className="font-medium text-foreground">
                  {SiteConfig.responseTime}
                </strong>
                . Same quality, same warranty, same honesty.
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