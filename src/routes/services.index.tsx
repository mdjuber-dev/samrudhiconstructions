import { createFileRoute } from "@tanstack/react-router";

import { SamrudhiServicesPage } from "@/components/samrudhi/services-page";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Construction Services Across Karnataka | Samrudhi Constructions" },
      {
        name: "description",
        content:
          "Explore Samrudhi Constructions services, including residential and commercial construction, turnkey builds, excavation, ready mix concrete, layout development, and renovation across Karnataka.",
      },
      {
        name: "keywords",
        content:
          "Samrudhi Constructions services, construction services Karnataka, residential construction, commercial construction, turnkey construction, layout development",
      },
      {
        property: "og:title",
        content: "Construction Services Across Karnataka | Samrudhi Constructions",
      },
      {
        property: "og:description",
        content:
          "Explore construction, turnkey, excavation, ready mix concrete, layout development, and renovation services across Karnataka.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SamrudhiServicesPage,
});
