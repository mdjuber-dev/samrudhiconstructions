import { createFileRoute } from "@tanstack/react-router";
import { LocationPage } from "@/components/samrudhi/location-page";
import { getLocationPage } from "@/lib/location-pages";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const page = getLocationPage("construction-services-karnataka")!;

export const Route = createFileRoute("/construction-services-karnataka")({
  head: () => ({
    ...pageMetadata({
      title: page.title,
      description: page.description,
      path: "/construction-services-karnataka",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            {
              name: "Construction Services Across Karnataka",
              path: "/construction-services-karnataka",
            },
          ]),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }),
      },
    ],
  }),
  component: () => <LocationPage page={page} />,
});
