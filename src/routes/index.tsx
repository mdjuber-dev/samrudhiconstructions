import { createFileRoute } from "@tanstack/react-router";
import { SamrudhiHomePage } from "@/components/samrudhi/home-page";
import { pageMetadata } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMetadata({
      title: "Construction Company in Karnataka | Samrudhi Constructions",
      description:
        "Samrudhi Constructions provides residential house construction, commercial construction, turnkey construction, and layout development services across Karnataka.",
      path: "/",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://samrudhiconstructions.in/",
            },
          ],
        }),
      },
    ],
  }),
  component: SamrudhiHomePage,
});
