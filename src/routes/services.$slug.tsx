import { createFileRoute, notFound } from "@tanstack/react-router";

import { ServiceDetailPage } from "@/components/samrudhi/service-detail-page";
import { SERVICE_CATALOG, SERVICE_DETAIL_CONTENT } from "@/lib/samrudhi-content";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = SERVICE_CATALOG.find((item) => item.slug === params.slug);
    if (!service) throw notFound();
    return { slug: service.slug, title: service.title, description: service.description };
  },
  head: ({ loaderData }) => {
    const title = `${loaderData?.title ?? "Construction Service"} | Samrudhi Constructions`;
    const description =
      loaderData?.description ?? "Explore Samrudhi Constructions services across Karnataka.";

    const path = `/services/${loaderData?.slug ?? ""}`;
    const detail = loaderData?.slug
      ? SERVICE_DETAIL_CONTENT[loaderData.slug as keyof typeof SERVICE_DETAIL_CONTENT]
      : undefined;
    return {
      ...pageMetadata({ title, description, path }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: loaderData?.title ?? "Construction Service", path },
            ]),
          ),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            serviceJsonLd({
              name: loaderData?.title ?? "Construction Service",
              description,
              path,
            }),
          ),
        },
        ...(detail
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: detail.faqs.map((faq) => ({
                    "@type": "Question",
                    name: faq.question,
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: faq.answer,
                    },
                  })),
                }),
              },
            ]
          : []),
      ],
    };
  },
  component: ServiceDetailRoute,
});

function ServiceDetailRoute() {
  const { slug } = Route.useLoaderData();
  return <ServiceDetailPage slug={slug} />;
}
