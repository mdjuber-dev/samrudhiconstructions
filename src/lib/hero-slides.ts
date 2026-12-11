import { RESIDENTIAL_INTERIOR_WALKTHROUGH } from "@/lib/construction-media";

export type HeroSlide =
  | {
      src: string;
      alt: string;
      objectPosition?: string;
      kind?: "image";
    }
  | {
      src: string;
      alt: string;
      objectPosition?: string;
      kind: "video";
      poster: string;
      caption: string;
    };

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    kind: "video",
    src: RESIDENTIAL_INTERIOR_WALKTHROUGH.src,
    poster: RESIDENTIAL_INTERIOR_WALKTHROUGH.poster,
    alt: "Client-provided Residential Interior Walkthrough video; project location and completion status are unconfirmed.",
    caption: "Residential Interior Walkthrough",
    objectPosition: "center center",
  },
  {
    src: "/assets/samrudhi/hero/residential-house-exterior.jpeg",
    alt: "Client-provided photograph of a multi-storey house exterior",
    objectPosition: "center 42%",
  },
  {
    src: "/assets/samrudhi/buildings/building-facade-construction.jpeg",
    alt: "Client-provided photograph of a multi-storey building facade; building use and completion status are unconfirmed.",
    objectPosition: "center 50%",
  },
  {
    src: "/assets/samrudhi/gallery/site-preparation-earthworks.jpeg",
    alt: "Client-provided photograph of earthworks and foundation columns at a building site; project details are unconfirmed.",
    objectPosition: "center 50%",
  },
  {
    src: "/assets/samrudhi/hero/residential-interior-construction.jpeg",
    alt: "Client-provided photograph of an interior during construction",
    objectPosition: "center 55%",
  },
  {
    src: "/assets/samrudhi/hero/residential-interior-finishing.jpeg",
    alt: "Client-provided photograph of interior finishing work",
    objectPosition: "center 50%",
  },
  {
    src: "/assets/samrudhi/hero/residential-living-room-interior.jpeg",
    alt: "Client-provided photograph of a residential living-room interior",
    objectPosition: "center 52%",
  },
  {
    src: "/assets/samrudhi/hero/residential-building-facade-night.jpeg",
    alt: "Client-provided photograph of an illuminated building facade",
    objectPosition: "center 44%",
  },
];
