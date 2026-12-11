import { describe, expect, it } from "vitest";

import { HERO_SLIDES } from "@/lib/hero-slides";
import { RESIDENTIAL_INTERIOR_WALKTHROUGH } from "@/lib/construction-media";

describe("hero slide sequence", () => {
  it("starts with the house image, walkthrough, building facade, and construction activity", () => {
    expect(HERO_SLIDES.slice(0, 4).map((slide) => slide.src)).toEqual([
      "/assets/samrudhi/hero/residential-house-exterior.jpeg",
      RESIDENTIAL_INTERIOR_WALKTHROUGH.src,
      "/assets/samrudhi/buildings/building-facade-construction.jpeg",
      "/assets/samrudhi/gallery/site-preparation-earthworks.jpeg",
    ]);
  });
});
