import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { breadcrumbJsonLd, organizationJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

describe("SEO data", () => {
  it("creates canonical and social metadata for a public page", () => {
    const metadata = pageMetadata({
      title: "Construction Services in Karnataka",
      description: "Construction services across Karnataka.",
      path: "/services",
    });

    expect(metadata.links).toContainEqual({
      rel: "canonical",
      href: "https://samrudhiconstructions.in/services",
    });
    expect(metadata.meta).toContainEqual({
      name: "robots",
      content: "index, follow, max-image-preview:large",
    });
  });

  it("emits organization, breadcrumb, and service JSON-LD", () => {
    expect(organizationJsonLd()["@graph"][0]).toMatchObject({
      "@type": ["Organization", "GeneralContractor"],
      name: "SAMRUDHI CONSTRUCTIONS",
    });
    expect(breadcrumbJsonLd([{ name: "Home", path: "/" }])["@type"]).toBe("BreadcrumbList");
    expect(
      serviceJsonLd({
        name: "Residential Construction",
        description: "Residential construction services.",
        path: "/services/residential-house-construction",
      }),
    ).toMatchObject({ "@type": "Service", name: "Residential Construction" });
  });

  it("includes the public routes in robots and sitemap", () => {
    const robots = readFileSync("public/robots.txt", "utf8");
    const sitemap = readFileSync("public/sitemap.xml", "utf8");

    expect(robots).toContain("Sitemap: https://samrudhiconstructions.in/sitemap.xml");
    expect(sitemap).toContain("https://samrudhiconstructions.in/services/layout-development");
  });
});
