import { describe, expect, it } from "vitest";

import { formatWhatsAppQuotationMessage, whatsappQuotationSchema } from "@/lib/whatsapp-quotation";

const validEnquiry = {
  name: "Asha Rao",
  phone: "+91 98765 43210",
  email: "asha@example.com",
  location: "Mysuru",
  plot_size: "30 x 40 ft",
  construction_type: "residential",
  floors: "2",
  estimated_budget: "12000000",
};

describe("WhatsApp quotation validation", () => {
  it("accepts a complete enquiry and parses its budget", () => {
    const result = whatsappQuotationSchema.safeParse(validEnquiry);

    expect(result.success).toBe(true);
    if (result.success) expect(result.data.estimated_budget).toBe(12_000_000);
  });

  it("requires a budget and rejects invalid phone numbers", () => {
    expect(
      whatsappQuotationSchema.safeParse({ ...validEnquiry, estimated_budget: "" }).success,
    ).toBe(false);
    expect(whatsappQuotationSchema.safeParse({ ...validEnquiry, phone: "12345" }).success).toBe(
      false,
    );
  });

  it("rejects budgets above the supported maximum", () => {
    expect(
      whatsappQuotationSchema.safeParse({ ...validEnquiry, estimated_budget: "1000000001" })
        .success,
    ).toBe(false);
  });

  it("formats all customer and project details for WhatsApp", () => {
    const result = whatsappQuotationSchema.safeParse(validEnquiry);
    expect(result.success).toBe(true);
    if (!result.success) return;

    expect(formatWhatsAppQuotationMessage(result.data)).toBe(
      [
        "Hello Samrudhi Constructions!",
        "",
        "I would like to request a construction quotation.",
        "",
        "Customer Details:",
        "Name: Asha Rao",
        "Phone: +91 98765 43210",
        "Email: asha@example.com",
        "",
        "Project Details:",
        "Location: Mysuru",
        "Plot Size: 30 x 40 ft",
        "Construction Type: Residential house",
        "Number of Floors: 2",
        "Estimated Budget: ₹1,20,00,000",
        "",
        "Please contact me regarding my construction project.",
        "",
        "Thank you.",
      ].join("\n"),
    );
  });
});
