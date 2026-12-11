import { createFileRoute } from "@tanstack/react-router";
import { LayoutDevelopmentPage } from "@/components/samrudhi/layout-development-page";

export const Route = createFileRoute("/services/layout-development")({
  head: () => ({
    meta: [
      { title: "Layout Development Across Karnataka | Samrudhi Constructions" },
      {
        name: "description",
        content:
          "Professional land planning and residential layout development services from Samrudhi Constructions, including plot planning, site development, land levelling, drainage, and utility planning.",
      },
      {
        name: "keywords",
        content:
          "layout development Karnataka, residential plotted layout, land planning, plot planning and demarcation, land levelling, drainage and utility planning, Samrudhi Constructions",
      },
      {
        property: "og:title",
        content: "Layout Development Across Karnataka | Samrudhi Constructions",
      },
      {
        property: "og:description",
        content:
          "Discuss residential layout development, land planning, plot planning, excavation, drainage, utilities, and internal infrastructure with Samrudhi Constructions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LayoutDevelopmentPage,
});
