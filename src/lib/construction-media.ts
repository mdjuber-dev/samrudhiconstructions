export const CONSTRUCTION_MEDIA_CATEGORIES = [
  {
    id: "residential",
    title: "Residential Construction",
    description: "Homes, villas, foundations, and residential building work.",
    serviceHref: "/services/residential-house-construction",
  },
  {
    id: "layout",
    title: "Layout Development",
    description: "Land planning, plotted layouts, site preparation, and development.",
    serviceHref: "/services/layout-development",
  },
  {
    id: "excavation",
    title: "JCB & Excavation",
    description: "Earthwork, digging, and land preparation.",
    serviceHref: "/services/jcb-excavation",
  },
  {
    id: "concrete",
    title: "Ready Mix Concrete",
    description: "Concrete supply, placement, and related work.",
    serviceHref: "/services/ready-mix-concrete",
  },
  {
    id: "commercial",
    title: "Commercial Construction",
    description: "Commercial buildings, apartments, and development work.",
    serviceHref: "/services/commercial-building-construction",
  },
  {
    id: "renovation",
    title: "Renovation & Remodeling",
    description: "Verified renovation and improvement work.",
    serviceHref: "/services/renovation-remodeling",
  },
  {
    id: "buildings",
    title: "Buildings",
    description: "Client-provided building exteriors without unconfirmed project claims.",
  },
  {
    id: "construction-work",
    title: "Construction Work",
    description: "Foundations and site work shown in client-provided photographs.",
  },
] as const;

export type ConstructionMediaCategory = (typeof CONSTRUCTION_MEDIA_CATEGORIES)[number]["id"];
export type ConstructionVideoCategory = ConstructionMediaCategory | "other";

export const CONSTRUCTION_VIDEO_CATEGORY_LABELS: Record<ConstructionVideoCategory, string> = {
  residential: "House Construction",
  layout: "Layout Development",
  excavation: "JCB & Excavation",
  concrete: "Ready Mix Concrete",
  commercial: "Commercial Construction",
  renovation: "Renovation & Remodeling",
  buildings: "Building Development",
  "construction-work": "Other Construction Activities",
  other: "Other Construction Activities",
};

export type ConstructionPhoto = {
  id: string;
  src: string;
  alt: string;
  title: string;
  description: string;
  category: ConstructionMediaCategory;
};

export type ConstructionVideo = {
  id: string;
  src: string;
  poster: string;
  type: "video/mp4" | "video/webm";
  title: string;
  description: string;
  category: ConstructionVideoCategory;
};

export const CONSTRUCTION_PHOTOS: readonly ConstructionPhoto[] = [
  {
    id: "house-exterior",
    src: "/assets/samrudhi/hero/residential-house-exterior.jpeg",
    alt: "Client-provided exterior photograph of a multi-storey house with a purple facade.",
    title: "House exterior",
    description:
      "A client-supplied residential exterior photograph; location and completion status are unconfirmed.",
    category: "residential",
  },
  {
    id: "residential-interior-construction",
    src: "/assets/samrudhi/hero/residential-interior-construction.jpeg",
    alt: "Client-provided view of an interior with building materials on the floor.",
    title: "Interior construction",
    description:
      "An interior construction photograph supplied by the client; project details are unconfirmed.",
    category: "residential",
  },
  {
    id: "residential-interior-finishing",
    src: "/assets/samrudhi/hero/residential-interior-finishing.jpeg",
    alt: "Client-provided photograph of a living area during interior finishing work.",
    title: "Interior finishing work",
    description:
      "A client-supplied interior photograph; location and project status are unconfirmed.",
    category: "residential",
  },
  {
    id: "residential-living-room",
    src: "/assets/samrudhi/hero/residential-living-room-interior.jpeg",
    alt: "Client-provided photograph of a finished living-room interior with timber and marble details.",
    title: "Living-room interior",
    description:
      "A client-supplied residential interior photograph; project details are unconfirmed.",
    category: "residential",
  },
  {
    id: "building-facade-night",
    src: "/assets/samrudhi/hero/residential-building-facade-night.jpeg",
    alt: "Client-provided photograph of an illuminated multi-storey building exterior at night.",
    title: "Illuminated building facade",
    description:
      "A client-supplied building exterior photograph; building use and completion status are unconfirmed.",
    category: "buildings",
  },
  {
    id: "interior-cabinetry",
    src: "/assets/samrudhi/residential/interior-cabinetry.jpeg",
    alt: "Client-provided photograph of built-in wooden cabinetry and decorative screens.",
    title: "Interior cabinetry",
    description:
      "A client-supplied residential interior photograph; location and project status are unconfirmed.",
    category: "residential",
  },
  {
    id: "interior-entry-hall",
    src: "/assets/samrudhi/residential/interior-entry-hall.jpeg",
    alt: "Client-provided photograph of an interior entry hall with a built-in bench.",
    title: "Interior entry hall",
    description:
      "A client-supplied residential interior photograph; project details are unconfirmed.",
    category: "residential",
  },
  {
    id: "wooden-entry-door",
    src: "/assets/samrudhi/residential/wooden-entry-door.jpeg",
    alt: "Client-provided close view of a wooden interior entry door.",
    title: "Wooden entry door",
    description: "A client-supplied photograph of residential interior detailing.",
    category: "residential",
  },
  {
    id: "rebar-foundation-excavation",
    src: "/assets/samrudhi/construction-work/rebar-foundation-excavation.jpeg",
    alt: "Client-provided photograph of reinforcing steel in an excavated foundation footing.",
    title: "Foundation reinforcement",
    description:
      "A client-supplied foundation-stage photograph; project location and details are unconfirmed.",
    category: "construction-work",
  },
  {
    id: "building-facade-construction",
    src: "/assets/samrudhi/buildings/building-facade-construction.jpeg",
    alt: "Client-provided photograph of a multi-storey building facade with visible construction materials.",
    title: "Building facade",
    description:
      "A client-supplied building photograph; building use and completion status are unconfirmed.",
    category: "buildings",
  },
  {
    id: "site-preparation-earthworks",
    src: "/assets/samrudhi/gallery/site-preparation-earthworks.jpeg",
    alt: "Client-provided photograph of earthworks and foundation columns at a building site.",
    title: "Site preparation",
    description:
      "A client-supplied site-work photograph; layout and project details are unconfirmed.",
    category: "construction-work",
  },
  {
    id: "modular-kitchen",
    src: "/assets/samrudhi/residential/modular-kitchen.jpeg",
    alt: "Client-provided photograph of a modular kitchen with white cabinets and a dark countertop.",
    title: "Kitchen interior",
    description:
      "A client-supplied residential interior photograph; location and project status are unconfirmed.",
    category: "residential",
  },
  {
    id: "wooden-interior-doorway",
    src: "/assets/samrudhi/residential/wooden-interior-doorway.jpeg",
    alt: "Client-provided photograph of a finished wooden interior doorway.",
    title: "Interior doorway",
    description: "A client-supplied photograph of residential interior detailing.",
    category: "residential",
  },
  {
    id: "hallway-wood-door",
    src: "/assets/samrudhi/residential/hallway-interior-wood-door.jpeg",
    alt: "Client-provided photograph of a wooden door and interior hallway.",
    title: "Hallway and woodwork",
    description:
      "A client-supplied residential interior photograph; project details are unconfirmed.",
    category: "residential",
  },
  {
    id: "entryway-and-kitchen",
    src: "/assets/samrudhi/residential/entryway-and-kitchen.jpeg",
    alt: "Client-provided photograph looking through an entryway toward a kitchen.",
    title: "Entryway and kitchen",
    description:
      "A client-supplied residential interior photograph; location and project status are unconfirmed.",
    category: "residential",
  },
  {
    id: "building-facade-scaffolding",
    src: "/assets/samrudhi/buildings/building-facade-scaffolding.jpeg",
    alt: "Client-provided photograph of a building facade surrounded by scaffolding.",
    title: "Facade with scaffolding",
    description:
      "A client-supplied construction photograph; building use and project status are unconfirmed.",
    category: "buildings",
  },
  {
    id: "interior-double-height-living-room",
    src: "/assets/samrudhi/residential/interior-double-height-living-room.jpeg",
    alt: "Client-provided interior photograph of a double-height living room with a staircase and balcony.",
    title: "Double-height living room",
    description:
      "A client-provided residential interior photograph; project location and completion status are unconfirmed.",
    category: "residential",
  },
  {
    id: "interior-dining-area",
    src: "/assets/samrudhi/residential/interior-dining-area.jpeg",
    alt: "Client-provided interior photograph of a dining area beside a staircase.",
    title: "Dining area and stairway",
    description:
      "A client-provided residential interior photograph; project location and completion status are unconfirmed.",
    category: "residential",
  },
  {
    id: "interior-living-room-tv-wall",
    src: "/assets/samrudhi/residential/interior-living-room-tv-wall.jpeg",
    alt: "Client-provided interior photograph of a living room with a feature TV wall.",
    title: "Living room feature wall",
    description:
      "A client-provided residential interior photograph; project location and completion status are unconfirmed.",
    category: "residential",
  },
  {
    id: "road-surfacing-site",
    src: "/assets/samrudhi/construction-work/road-surfacing-site.jpeg",
    alt: "Client-provided photograph of road surfacing and work at a construction site.",
    title: "Road surfacing work",
    description:
      "A client-provided site-work photograph; project location and completion status are unconfirmed.",
    category: "construction-work",
  },
  {
    id: "layout-road-base-preparation",
    src: "/assets/samrudhi/layout-development/road-base-preparation.jpeg",
    alt: "Client-provided photograph of road base preparation in a developing area.",
    title: "Road base preparation",
    description:
      "A client-provided image associated with layout development; location and project status are unconfirmed.",
    category: "layout",
  },
  {
    id: "layout-road-asphalt-work",
    src: "/assets/samrudhi/layout-development/road-asphalt-work.jpeg",
    alt: "Client-provided photograph of road surfacing work with fresh asphalt.",
    title: "Road surfacing",
    description:
      "A client-provided image associated with layout development; location and project status are unconfirmed.",
    category: "layout",
  },
  {
    id: "layout-road-concrete-finishing",
    src: "/assets/samrudhi/layout-development/road-concrete-finishing.jpeg",
    alt: "Client-provided photograph of workers finishing a road surface.",
    title: "Road surface finishing",
    description:
      "A client-provided image associated with layout development; location and project status are unconfirmed.",
    category: "layout",
  },
  {
    id: "layout-site-road-development",
    src: "/assets/samrudhi/layout-development/site-road-development.jpeg",
    alt: "Client-provided photograph of a road under development beside nearby homes.",
    title: "Road development site",
    description:
      "A client-provided image associated with layout development; location and project status are unconfirmed.",
    category: "layout",
  },
];
export const RESIDENTIAL_INTERIOR_WALKTHROUGH: ConstructionVideo = {
  id: "residential-interior-tour",
  src: "/assets/samrudhi/videos/residential-interior-tour.mp4",
  poster: "/assets/samrudhi/videos/posters/residential-interior-tour.jpg",
  type: "video/mp4",
  title: "Residential interior walkthrough",
  description:
    "A client-provided walkthrough of residential interiors and wood detailing; location and completion status are unconfirmed.",
  category: "residential",
};

export const CONSTRUCTION_VIDEOS: readonly ConstructionVideo[] = [
  RESIDENTIAL_INTERIOR_WALKTHROUGH,
  {
    id: "residential-exterior-lighting",
    src: "/assets/samrudhi/videos/residential-exterior-lighting.mp4",
    poster: "/assets/samrudhi/videos/posters/residential-exterior-lighting.jpg",
    type: "video/mp4",
    title: "Exterior lighting and finish",
    description:
      "Client-provided footage of exterior wall lighting and finish details; project location and completion status are unconfirmed.",
    category: "residential",
  },
  {
    id: "interior-finishing-walkthrough",
    src: "/assets/samrudhi/videos/interior-finishing-walkthrough.mp4",
    poster: "/assets/samrudhi/videos/posters/interior-finishing-walkthrough.jpg",
    type: "video/mp4",
    title: "Interior finish walkthrough",
    description:
      "Client-provided footage of residential interior spaces and finishes; project location and completion status are unconfirmed.",
    category: "residential",
  },
  {
    id: "residential-interior-details",
    src: "/assets/samrudhi/videos/residential-interior-details.mp4",
    poster: "/assets/samrudhi/videos/posters/residential-interior-details.jpg",
    type: "video/mp4",
    title: "Residential doorway and interior",
    description:
      "Client-provided footage of a residential doorway and interior details; project location and completion status are unconfirmed.",
    category: "residential",
  },
];
