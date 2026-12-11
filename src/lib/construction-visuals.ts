import samrudhiApartments from "@/assets/samrudhi-apartments.webp";
import samrudhiCommercial from "@/assets/samrudhi-commercial.webp";
import samrudhiConcrete from "@/assets/samrudhi-concrete.webp";
import samrudhiExcavation from "@/assets/samrudhi-excavation.webp";
import samrudhiLayoutDevelopment from "@/assets/samrudhi-layout-development.jpg";
import samrudhiRenovation from "@/assets/samrudhi-renovation.webp";
import samrudhiRoadwork from "@/assets/samrudhi-roadwork.webp";
import samrudhiTurnkey from "@/assets/samrudhi-turnkey.webp";
import samrudhiVilla from "@/assets/samrudhi-villa.webp";
import { CONSTRUCTION_PHOTOS, type ConstructionMediaCategory } from "@/lib/construction-media";
import type { ServiceSlug } from "@/lib/samrudhi-content";

export type ConstructionVisual = {
  src: string;
  alt: string;
  kind: "client" | "illustrative";
};

const illustrativeVisuals = {
  residential: {
    src: samrudhiVilla,
    alt: "Illustrative image of a modern Indian luxury villa with a landscaped garden; not a verified Samrudhi project.",
    kind: "illustrative",
  },
  commercial: {
    src: samrudhiCommercial,
    alt: "Illustrative image of a contemporary commercial building with a glass facade; not a verified Samrudhi project.",
    kind: "illustrative",
  },
  apartments: {
    src: samrudhiApartments,
    alt: "Illustrative image of a modern multi-storey residential apartment building; not a verified Samrudhi project.",
    kind: "illustrative",
  },
  turnkey: {
    src: samrudhiTurnkey,
    alt: "Illustrative image of a finished luxury home and project team; not a verified Samrudhi project.",
    kind: "illustrative",
  },
  layout: {
    src: samrudhiLayoutDevelopment,
    alt: "Illustrative aerial view of a planned residential plotted layout; not a verified Samrudhi project.",
    kind: "illustrative",
  },
  excavation: {
    src: samrudhiExcavation,
    alt: "Illustrative image of a yellow excavator preparing a construction site; not a verified Samrudhi project.",
    kind: "illustrative",
  },
  concrete: {
    src: samrudhiConcrete,
    alt: "Illustrative image of ready-mix concrete being placed at a construction site; not a verified Samrudhi project.",
    kind: "illustrative",
  },
  renovation: {
    src: samrudhiRenovation,
    alt: "Illustrative image of a renovated modern Indian home interior; not a verified Samrudhi project.",
    kind: "illustrative",
  },
  civilEngineering: {
    src: samrudhiRoadwork,
    alt: "Illustrative image of road paving and civil construction work; not a verified Samrudhi project.",
    kind: "illustrative",
  },
} as const satisfies Record<string, ConstructionVisual>;

const residentialPhoto = CONSTRUCTION_PHOTOS.find((photo) => photo.id === "house-exterior");

export const SERVICE_VISUALS: Record<ServiceSlug, ConstructionVisual> = {
  "residential-house-construction": residentialPhoto
    ? { src: residentialPhoto.src, alt: residentialPhoto.alt, kind: "client" }
    : illustrativeVisuals.residential,
  "commercial-building-construction": illustrativeVisuals.commercial,
  "apartment-construction": illustrativeVisuals.apartments,
  "turnkey-construction": illustrativeVisuals.turnkey,
  "jcb-excavation": illustrativeVisuals.excavation,
  "ready-mix-concrete": illustrativeVisuals.concrete,
  "layout-development": illustrativeVisuals.layout,
  "renovation-remodeling": illustrativeVisuals.renovation,
};

export const CATEGORY_ILLUSTRATIONS: Record<ConstructionMediaCategory, ConstructionVisual> = {
  residential: illustrativeVisuals.residential,
  layout: SERVICE_VISUALS["layout-development"],
  excavation: SERVICE_VISUALS["jcb-excavation"],
  concrete: SERVICE_VISUALS["ready-mix-concrete"],
  commercial: SERVICE_VISUALS["commercial-building-construction"],
  renovation: SERVICE_VISUALS["renovation-remodeling"],
  buildings: illustrativeVisuals.apartments,
  "construction-work": illustrativeVisuals.civilEngineering,
};

export const LAYOUT_DEVELOPMENT_VISUAL = illustrativeVisuals.layout;
