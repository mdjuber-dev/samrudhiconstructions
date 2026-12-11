export type LocationPageData = {
  slug:
    | "construction-company-hubli"
    | "construction-company-dharwad"
    | "house-construction-hubli"
    | "house-construction-dharwad"
    | "construction-services-karnataka";
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: readonly {
    title: string;
    paragraphs: readonly string[];
  }[];
  faqs: readonly {
    question: string;
    answer: string;
  }[];
};

export const LOCATION_PAGES: readonly LocationPageData[] = [
  {
    slug: "construction-company-hubli",
    title: "Construction Company in Hubli | Samrudhi Constructions",
    description:
      "Discuss residential, commercial and turnkey construction with Samrudhi Constructions for projects in Hubli and the wider Karnataka service area.",
    h1: "Construction Company in Hubli",
    intro:
      "Samrudhi Constructions helps homeowners and businesses discuss residential, commercial, turnkey and layout development requirements in Hubli. Project availability, scope and site requirements are confirmed directly for each enquiry.",
    sections: [
      {
        title: "Construction services for Hubli project briefs",
        paragraphs: [
          "Start with a clear scope for house construction, commercial building work, apartment development, turnkey coordination, excavation, ready-mix concrete, layout development or renovation.",
          "Share the plot location, construction type, approximate floor count and current project stage. This gives the team a useful basis for the first discussion.",
        ],
      },
      {
        title: "Discuss a project in Hubli",
        paragraphs: [
          "Use the quotation form or WhatsApp enquiry to share the project location and requirements. Final scope, materials, timelines and service availability are confirmed with Samrudhi Constructions.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does Samrudhi Constructions handle projects in Hubli?",
        answer:
          "Hubli is part of the company's stated Karnataka service market. Confirm project availability, site access and scope directly before work is planned.",
      },
      {
        question: "What information should I share for a Hubli construction enquiry?",
        answer:
          "Share the project location, plot size, construction type, planned floors, estimated budget and the stage of the project.",
      },
    ],
  },
  {
    slug: "construction-company-dharwad",
    title: "Construction Company in Dharwad | Samrudhi Constructions",
    description:
      "Discuss residential house, commercial building and turnkey construction projects in Dharwad with Samrudhi Constructions.",
    h1: "Construction Company in Dharwad",
    intro:
      "Samrudhi Constructions supports construction discussions for Dharwad homeowners and businesses. The team reviews each project brief before confirming scope, schedule and next steps.",
    sections: [
      {
        title: "Building services for Dharwad",
        paragraphs: [
          "Enquiries can cover residential construction, commercial buildings, apartment projects, turnkey construction, excavation, ready-mix concrete, layout development and remodeling.",
          "A real project brief should include the site location, plot dimensions, intended use, floor count and any preferred completion priorities.",
        ],
      },
      {
        title: "Start with a direct project conversation",
        paragraphs: [
          "The first step is a practical discussion about site requirements and project scope. Pricing and inclusions are confirmed separately for each proposal.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I enquire about house construction in Dharwad?",
        answer:
          "Yes. Share the Dharwad project location, plot details and intended house type through the quotation form or WhatsApp.",
      },
      {
        question: "Are turnkey construction details confirmed before work begins?",
        answer:
          "Yes. Turnkey scope, materials, responsibilities and project stages should be discussed and confirmed by the company for each project.",
      },
    ],
  },
  {
    slug: "house-construction-hubli",
    title: "House Construction in Hubli | Samrudhi Constructions",
    description:
      "Plan a house construction discussion in Hubli with Samrudhi Constructions for residential scope, drawings, execution and project coordination.",
    h1: "House Construction in Hubli",
    intro:
      "A house project is easier to discuss when the plot, intended floors, room requirements and budget range are clear. Samrudhi Constructions provides a direct construction enquiry path for homeowners in Hubli.",
    sections: [
      {
        title: "Residential house construction planning",
        paragraphs: [
          "A first house-construction discussion can cover the plot location, building footprint, floor plan priorities, structural requirements and preferred project stage.",
          "For turnkey enquiries, state which planning or construction responsibilities should be discussed together so the scope can be clarified without assumptions.",
        ],
      },
      {
        title: "Prepare your Hubli house brief",
        paragraphs: [
          "Include plot size, house type, number of floors, estimated budget, target start period and any layout or renovation requirements.",
          "Details are confirmed with the project team; no price or completion timeline is assumed by this website.",
        ],
      },
    ],
    faqs: [
      {
        question: "How do I start house construction in Hubli?",
        answer:
          "Submit the quotation form with your plot and house details or send a WhatsApp enquiry describing the intended project.",
      },
      {
        question: "Can I discuss a turnkey house in Hubli?",
        answer:
          "Yes. Turnkey house scope can be discussed separately from basic construction work so responsibilities and inclusions are clear.",
      },
    ],
  },
  {
    slug: "house-construction-dharwad",
    title: "House Construction in Dharwad | Samrudhi Constructions",
    description:
      "Discuss residential house construction in Dharwad, including house scope, floor planning, site requirements and turnkey coordination.",
    h1: "House Construction in Dharwad",
    intro:
      "Samrudhi Constructions accepts house-construction enquiries from Dharwad and nearby areas. Each project begins with the owner's plot, requirements and intended scope.",
    sections: [
      {
        title: "A clear starting point for a Dharwad house",
        paragraphs: [
          "Provide the site location, plot dimensions, house type, floor count and any specific room or exterior requirements.",
          "The team can then discuss the relevant construction stage and identify what needs to be confirmed before work starts.",
        ],
      },
      {
        title: "Residential and turnkey options",
        paragraphs: [
          "Residential construction and turnkey services can be discussed according to the project brief. Confirmed pricing, materials and timeline details remain project-specific.",
        ],
      },
    ],
    faqs: [
      {
        question: "What house details are useful for an initial Dharwad enquiry?",
        answer:
          "Useful details include plot size, house type, planned floors, location, approximate budget and preferred start period.",
      },
      {
        question: "Can I ask for a project-specific quotation?",
        answer:
          "Yes. Use the quotation form or WhatsApp to request a project discussion. Scope and pricing must be confirmed by the Samrudhi team.",
      },
    ],
  },
  {
    slug: "construction-services-karnataka",
    title: "Construction Services Across Karnataka | Samrudhi Constructions",
    description:
      "Explore construction services across Karnataka, including residential, commercial, turnkey, excavation, concrete, layout development and renovation.",
    h1: "Construction Services Across Karnataka",
    intro:
      "Samrudhi Constructions serves project enquiries across Karnataka and discusses service availability directly with customers in each location. The primary market includes Hubli and Dharwad.",
    sections: [
      {
        title: "Residential and commercial construction",
        paragraphs: [
          "Residential projects can include houses, apartments and home renovation. Commercial enquiries can cover offices, shops and other building briefs.",
          "Project scope is assessed from the site location, intended use, floor count and relevant customer requirements.",
        ],
      },
      {
        title: "Supporting construction services",
        paragraphs: [
          "The company also provides enquiry routes for turnkey construction, JCB and excavation, ready-mix concrete, and layout development.",
          "Confirm whether a service is available at the project location before relying on a listed service for planning.",
        ],
      },
    ],
    faqs: [
      {
        question: "Where does Samrudhi Constructions provide services?",
        answer:
          "The company states service coverage across Karnataka, with a primary market in Hubli and Dharwad. Project availability is confirmed for each location.",
      },
      {
        question: "How should I enquire from another Karnataka city?",
        answer:
          "Share the exact project location and required service in the quotation form or WhatsApp enquiry so availability can be discussed.",
      },
    ],
  },
] as const;

export function getLocationPage(slug: LocationPageData["slug"]) {
  return LOCATION_PAGES.find((page) => page.slug === slug);
}
