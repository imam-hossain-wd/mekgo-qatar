import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/data/services/services";
import { SiteConfig } from "@/config/siteConfig";
import { ServiceDetailPage } from "@/components/Page/ServicePage/ServiceDetailPage";

/* ============================================================
   STATIC PARAMS — pre-render every service at build time
   ============================================================ */
export function generateStaticParams() {
    return services.map((service) => ({ slug: service.slug }));
}

/* ============================================================
   METADATA — dynamic per service
   ============================================================ */
export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const service = services.find((s) => s.slug === slug);

    if (!service) {
        return { title: `Service Not Found | ${SiteConfig.brandName}` };
    }

    return {
        title: service.metaTitle || `${service.name} | ${SiteConfig.brandName}`,
        description:
            service.metaDescription ||
            `Professional ${service.name} across ${SiteConfig.city}. 24/7 mobile service, ${SiteConfig.responseTime} dispatch.`,
        openGraph: {
            title: service.metaTitle || service.name,
            description: service.metaDescription || service.name,
            url: `${SiteConfig.url}/services/${service.slug}`,
        },
        alternates: {
            canonical: `${SiteConfig.url}/services/${service.slug}`,
        },
    };
}

/* ============================================================
   ROUTE — find service, 404 if missing, render page
   ============================================================ */
export default async function ServiceRoute({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const service = services.find((s) => s.slug === slug);

    if (!service) notFound();

    const related = services
        .filter((s) => s.slug !== service.slug)
        .slice(0, 4);

    return <ServiceDetailPage service={service} related={related} />;
}