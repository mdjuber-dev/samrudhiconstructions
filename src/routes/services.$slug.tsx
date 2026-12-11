import { createFileRoute, notFound } from "@tanstack/react-router";

import { ServiceDetailPage } from "@/components/samrudhi/service-detail-page";
import { SERVICE_CATALOG } from "@/lib/samrudhi-content";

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

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ServiceDetailRoute,
});

function ServiceDetailRoute() {
  const { slug } = Route.useLoaderData();
  return <ServiceDetailPage slug={slug} />;
}
