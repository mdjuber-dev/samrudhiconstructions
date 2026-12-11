import { createFileRoute } from "@tanstack/react-router";
import { SamrudhiHomePage } from "@/components/samrudhi/home-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SAMRUDHI CONSTRUCTIONS | Building Dreams • Creating Value" },
      {
        name: "description",
        content:
          "Explore home, commercial, turnkey, and infrastructure construction services across Karnataka with Samrudhi Constructions.",
      },
      {
        property: "og:title",
        content: "SAMRUDHI CONSTRUCTIONS | Building Dreams • Creating Value",
      },
      {
        property: "og:description",
        content:
          "Construction services across Karnataka. Contact Samrudhi Constructions by WhatsApp for project enquiries.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SamrudhiHomePage,
});
