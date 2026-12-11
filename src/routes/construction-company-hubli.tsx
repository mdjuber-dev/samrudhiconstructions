import { createFileRoute } from "@tanstack/react-router";
import { LocationPage } from "@/components/samrudhi/location-page";
import { getLocationPage } from "@/lib/location-pages";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const page = getLocationPage("construction-company-hubli")!;

export const Route = createFileRoute("/construction-company-hubli")({
  head: () => ({
    ...pageMetadata({
      title: page.title,
      description: page.description,
      path: "/construction-company-hubli",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Construction Company in Hubli", path: "/construction-company-hubli" },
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
