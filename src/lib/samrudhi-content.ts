export const COMPANY = {
  name: "SAMRUDHI CONSTRUCTIONS",
  tagline: "Building Dreams • Creating Value",
  contactName: "Yashwant Jadhav",
  phone: "9620025346",
  phoneInternational: "+919620025346",
  whatsappUrl: "https://wa.me/919620025346",
  instagramUrl: "https://www.instagram.com/samrudhiconstructions/",
  instagramHandle: "@samrudhiconstructions",
  coverage: "Across Karnataka",
} as const;

export const HERO_SLIDE_INTERVAL_MS = 4500;
export const HERO_FIRST_VIDEO_INTERVAL_MS = 6000;

export const SERVICE_CATALOG = [
  {
    slug: "residential-house-construction",
    title: "Residential House Construction",
    description:
      "Discuss residential house construction in Karnataka, including plot requirements, floor planning, project scope and confirmed building stages.",
  },
  {
    slug: "commercial-building-construction",
    title: "Commercial Building Construction",
    description:
      "Discuss commercial building construction in Karnataka for offices, shops and planned commercial spaces.",
  },
  {
    slug: "apartment-construction",
    title: "Apartment Construction",
    description:
      "Discuss apartment construction scope, floors, units, site requirements and project coordination across Karnataka.",
  },
  {
    slug: "turnkey-construction",
    title: "Turnkey Construction",
    description:
      "Discuss turnkey construction scope, planning responsibilities and confirmed project stages across Karnataka.",
  },
  {
    slug: "jcb-excavation",
    title: "JCB & Excavation",
    description:
      "Discuss JCB excavation and earthwork requirements, site access and project availability across Karnataka.",
  },
  {
    slug: "ready-mix-concrete",
    title: "Ready Mix Concrete",
    description:
      "Discuss ready-mix concrete quantity, placement, timing and specifications for your Karnataka construction project.",
  },
  {
    slug: "layout-development",
    title: "Layout Development",
    description:
      "Discuss residential layout development, plot planning, site preparation, drainage and utility planning across Karnataka.",
  },
  {
    slug: "renovation-remodeling",
    title: "Renovation & Remodeling",
    description:
      "Discuss renovation and remodeling scope for existing homes and workspaces in Karnataka.",
  },
] as const;

export type ServiceSlug = (typeof SERVICE_CATALOG)[number]["slug"];

export const SERVICE_DETAIL_CONTENT: Record<
  ServiceSlug,
  {
    overview: readonly string[];
    benefits: readonly string[];
    process: readonly string[];
    faqs: readonly { question: string; answer: string }[];
  }
> = {
  "residential-house-construction": {
    overview: [
      "Residential house construction starts with the plot, intended floor plan, site conditions and agreed scope.",
      "Samrudhi Constructions discusses structural coordination, building stages and project-specific inclusions before work is confirmed.",
    ],
    benefits: [
      "Scope is discussed around your house requirements.",
      "Plot size, floors and construction type shape the project brief.",
      "Materials, responsibilities and timeline are confirmed separately.",
    ],
    process: [
      "Share the plot location and house requirements.",
      "Discuss the construction scope and project stage.",
      "Confirm the agreed inclusions, responsibilities and next steps.",
    ],
    faqs: [
      {
        question: "What details are needed to discuss house construction?",
        answer:
          "Share the plot location and size, intended floors, construction type, estimated budget and current project stage.",
      },
      {
        question: "Are construction prices confirmed on this page?",
        answer:
          "No. Project scope and pricing depend on the site and customer requirements and are confirmed directly.",
      },
    ],
  },
  "commercial-building-construction": {
    overview: [
      "Commercial construction enquiries cover the intended use, floor count, site conditions and approved project scope.",
      "Planning and execution responsibilities are discussed for the specific commercial brief.",
    ],
    benefits: [
      "The project brief is defined around intended use.",
      "Scope can include building work and coordination.",
      "Requirements are confirmed before a proposal is made.",
    ],
    process: [
      "Share the site and commercial use.",
      "Discuss floors, access and scope.",
      "Confirm project responsibilities and next steps.",
    ],
    faqs: [
      {
        question: "What commercial projects can I enquire about?",
        answer:
          "You can discuss offices, shops, mixed-use buildings and other planned commercial construction according to availability.",
      },
      {
        question: "Can a commercial project include planning and construction?",
        answer:
          "Yes, planning and construction responsibilities can be discussed together and confirmed in the project scope.",
      },
    ],
  },
  "apartment-construction": {
    overview: [
      "Apartment construction discussions require the site, unit plan, intended floors and proposed scope.",
      "The project team can clarify coordination, construction stages and responsibilities for the brief.",
    ],
    benefits: [
      "The scope follows the apartment plan.",
      "Multiple floors and shared areas can be discussed.",
      "Project requirements are confirmed directly.",
    ],
    process: [
      "Share location and apartment plan.",
      "Discuss units, floors and site requirements.",
      "Confirm scope and next steps.",
    ],
    faqs: [
      {
        question: "What apartment project information should I provide?",
        answer:
          "Provide the location, plot size, number of units or floors, intended use and current project stage.",
      },
      {
        question: "Does this page provide apartment prices?",
        answer:
          "No. Apartment pricing and scope depend on the project brief and are confirmed separately.",
      },
    ],
  },
  "turnkey-construction": {
    overview: [
      "Turnkey construction brings planning and construction responsibilities into one project discussion.",
      "The exact inclusions must be agreed and confirmed for each project.",
    ],
    benefits: [
      "One point of discussion for the project scope.",
      "Planning, construction and coordination can be reviewed together.",
      "Responsibilities are confirmed before work begins.",
    ],
    process: [
      "Define the house or building brief.",
      "Review requested planning and construction responsibilities.",
      "Agree the inclusions and project stages.",
    ],
    faqs: [
      {
        question: "What does turnkey construction include?",
        answer:
          "The exact inclusion list varies by project. Planning, construction and coordination responsibilities must be agreed in the confirmed scope.",
      },
      {
        question: "Can I discuss a turnkey house before finalising the design?",
        answer:
          "Yes. A first discussion can clarify how design, scope and construction responsibilities may be handled.",
      },
    ],
  },
  "jcb-excavation": {
    overview: [
      "JCB and excavation services are discussed according to site access, soil conditions, work volume and safety requirements.",
      "Availability and suitable equipment must be confirmed for the project location.",
    ],
    benefits: [
      "Scope is based on the site and required work.",
      "Access and working conditions are considered.",
      "Scheduling is confirmed separately.",
    ],
    process: [
      "Describe the excavation requirement.",
      "Confirm location and access.",
      "Arrange scope and scheduling with the team.",
    ],
    faqs: [
      {
        question: "What excavation details are useful for a quote?",
        answer:
          "Share the location, approximate work area or depth, site access and the type of excavation required.",
      },
      {
        question: "Is excavation equipment availability guaranteed?",
        answer:
          "No. Equipment and schedule availability must be confirmed for the project location.",
      },
    ],
  },
  "ready-mix-concrete": {
    overview: [
      "Ready-mix concrete enquiries include the required volume, placement location, access and relevant timing.",
      "Concrete grade and supply details are confirmed for the project rather than assumed.",
    ],
    benefits: [
      "Supply requirements are discussed against the actual pour.",
      "Site access and placement needs are considered.",
      "Specifications are confirmed by the project team.",
    ],
    process: [
      "Share the pour location and required quantity.",
      "Confirm access and scheduling.",
      "Confirm grade and supply arrangements.",
    ],
    faqs: [
      {
        question: "What information is needed for a ready-mix concrete enquiry?",
        answer:
          "Provide the location, approximate quantity, pour time, site access and any required specification.",
      },
      {
        question: "Can the exact concrete mix be confirmed here?",
        answer: "No. Concrete grade and mix requirements must be confirmed for the project.",
      },
    ],
  },
  "layout-development": {
    overview: [
      "Layout development covers planning and site work for a plotted layout according to the land and project brief.",
      "Roads, drainage, utilities and other scope items are discussed and confirmed for the site.",
    ],
    benefits: [
      "The brief is shaped around the actual land.",
      "Plot planning and site development can be discussed together.",
      "Scope and responsibilities are confirmed before work.",
    ],
    process: [
      "Discuss the land location and intended layout.",
      "Review plot planning and development scope.",
      "Confirm planning and work stages.",
    ],
    faqs: [
      {
        question: "What layout development services can be discussed?",
        answer:
          "Typical discussion points include plot planning, site development, land levelling, roads, drainage and utility planning.",
      },
      {
        question: "Does a layout proposal include statutory approvals?",
        answer:
          "Approval responsibilities should be confirmed separately. This website does not present approvals or authority processes as completed work.",
      },
    ],
  },
  "renovation-remodeling": {
    overview: [
      "Renovation and remodeling enquiries cover the existing space, requested changes and project scope.",
      "The condition of the existing structure and required access are considered before work is planned.",
    ],
    benefits: [
      "Existing space requirements are discussed.",
      "Interior or exterior scope can be clarified.",
      "Work stages are confirmed for the project.",
    ],
    process: [
      "Share the property location and renovation needs.",
      "Discuss the existing condition and intended change.",
      "Confirm the work scope and next steps.",
    ],
    faqs: [
      {
        question: "What renovation work can I discuss?",
        answer:
          "You can discuss interior, exterior, layout and improvement needs according to the condition and scope of the existing property.",
      },
      {
        question: "Can a renovation quote be provided online?",
        answer:
          "An initial discussion can be prepared online, but final scope and pricing require project details and confirmation.",
      },
    ],
  },
};

export const PROJECT_CATEGORIES = [
  "Residential",
  "Commercial",
  "Apartments",
  "Layout Development",
  "Other Projects",
] as const;

export const PROCESS_STEPS = [
  "Raise a Request",
  "Meet Our Expert",
  "Confirm Project",
  "Receive Designs",
  "Track Construction",
  "Final Handover",
] as const;

export const FAQS = [
  {
    question: "Where does Samrudhi Constructions work?",
    answer:
      "Samrudhi Constructions serves projects across Karnataka. Share your project location in the quotation form so the team can respond to your enquiry.",
  },
  {
    question: "What types of construction work can I ask about?",
    answer:
      "You can enquire about residential and rental houses, commercial construction, turnkey construction, JCB and excavation, ready mix concrete, layout development, and renovation or remodeling.",
  },
  {
    question: "How much does construction cost per square foot?",
    answer:
      "Construction costs depend on project scope, location, and material selections. Share your project details for a project-specific discussion.",
  },
  {
    question: "Can I discuss a different number of floors or a rental build?",
    answer:
      "Yes. Include the construction type and planned floor count in your enquiry so the team can understand your brief.",
  },
  {
    question: "How do I begin a project discussion?",
    answer:
      "Share your contact details, location, plot size, construction type, floor count, and estimated budget in the quotation form, or call Yashwant Jadhav directly.",
  },
  {
    question: "Can I discuss layout development and excavation?",
    answer:
      "Layout development and JCB and excavation are among the services listed by Samrudhi Constructions.",
  },
  {
    question: "Are the displayed project photos completed Samrudhi projects?",
    answer:
      "No completed project photos have been supplied yet. The project gallery will show only genuine Samrudhi work once the company adds it.",
  },
] as const;
