import { createFileRoute } from "@tanstack/react-router";

import { SamrudhiServicesPage } from "@/components/samrudhi/services-page";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const Route = createFileRoute("/services/")({
  head: () => ({
    ...pageMetadata({
      title: "Construction Services in Karnataka | Samrudhi Constructions",
      description:
        "Explore residential construction, commercial construction, turnkey construction, excavation, ready-mix concrete, layout development, and renovation services across Karnataka.",
      path: "/services",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ),
      },
    ],
  }),
  component: SamrudhiServicesPage,
});
