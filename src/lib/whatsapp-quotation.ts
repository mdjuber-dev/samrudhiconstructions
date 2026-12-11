import { z } from "zod";

export const CONSTRUCTION_TYPE_VALUES = [
  "residential",
  "rental",
  "commercial",
  "turnkey",
  "excavation",
  "ready-mix-concrete",
  "layout-development",
  "renovation",
  "other",
] as const;

export const FLOOR_VALUES = ["1", "2", "3", "4", "5+", "undecided"] as const;

export const whatsappQuotationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name.")
    .max(100, "Name must be 100 characters or fewer."),
  phone: z
    .string()
    .trim()
    .min(10, "Enter a valid contact number.")
    .max(24, "Enter a valid contact number.")
    .regex(/^[+0-9(). -]+$/, "Use only numbers and standard phone punctuation.")
    .refine((value) => {
      const digits = value.replace(/\D/g, "").length;
      return digits >= 10 && digits <= 15;
    }, "Contact number must contain 10 to 15 digits."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(254, "Email must be 254 characters or fewer."),
  location: z
    .string()
    .trim()
    .min(2, "Enter the project location.")
    .max(120, "Location must be 120 characters or fewer."),
  plot_size: z
    .string()
    .trim()
    .min(1, "Enter the plot size.")
    .max(80, "Plot size must be 80 characters or fewer."),
  construction_type: z.enum(CONSTRUCTION_TYPE_VALUES),
  floors: z.enum(FLOOR_VALUES),
  estimated_budget: z
    .string()
    .trim()
    .min(1, "Enter your estimated budget.")
    .regex(/^\d+(?:\.\d{1,2})?$/, "Enter a valid estimated budget.")
    .transform(Number)
    .pipe(
      z
        .number()
        .finite()
        .min(0, "Budget cannot be negative.")
        .max(1_000_000_000, "Enter a budget up to ₹1,000,000,000."),
    ),
});

export type WhatsAppQuotation = z.infer<typeof whatsappQuotationSchema>;

const constructionTypeLabels: Record<WhatsAppQuotation["construction_type"], string> = {
  residential: "Residential house",
  rental: "Rental house",
  commercial: "Commercial",
  turnkey: "Complete turnkey",
  excavation: "JCB & excavation",
  "ready-mix-concrete": "Ready mix concrete",
  "layout-development": "Layout development",
  renovation: "Renovation",
  other: "Other service",
};

const floorLabels: Record<WhatsAppQuotation["floors"], string> = {
  "1": "1",
  "2": "2",
  "3": "3",
  "4": "4",
  "5+": "5 or more",
  undecided: "Not decided",
};

export function formatWhatsAppQuotationMessage(details: WhatsAppQuotation) {
  return [
    "Hello Samrudhi Constructions!",
    "",
    "I would like to request a construction quotation.",
    "",
    "Customer Details:",
    `Name: ${details.name}`,
    `Phone: ${details.phone}`,
    `Email: ${details.email}`,
    "",
    "Project Details:",
    `Location: ${details.location}`,
    `Plot Size: ${details.plot_size}`,
    `Construction Type: ${constructionTypeLabels[details.construction_type]}`,
    `Number of Floors: ${floorLabels[details.floors]}`,
    `Estimated Budget: ₹${details.estimated_budget.toLocaleString("en-IN")}`,
    "",
    "Please contact me regarding my construction project.",
    "",
    "Thank you.",
  ].join("\n");
}
