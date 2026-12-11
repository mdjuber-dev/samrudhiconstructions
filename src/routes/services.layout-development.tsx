import { createFileRoute } from "@tanstack/react-router";
import { LayoutDevelopmentPage } from "@/components/samrudhi/layout-development-page";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/services/layout-development")({
  head: () => ({
    ...pageMetadata({
      title: "Layout Development Services in Karnataka | Samrudhi Constructions",
      description:
        "Discuss residential layout development, land planning, plot planning, site development, drainage, and utility planning with Samrudhi Constructions across Karnataka.",
      path: "/services/layout-development",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Layout Development", path: "/services/layout-development" },
          ]),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          serviceJsonLd({
            name: "Layout Development Services",
            description:
              "Residential layout development, land planning, plot planning, site development, drainage, and utility planning across Karnataka.",
            path: "/services/layout-development",
          }),
        ),
      },
    ],
  }),
  component: LayoutDevelopmentPage,
});
