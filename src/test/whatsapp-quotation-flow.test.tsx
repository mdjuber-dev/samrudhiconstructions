import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SamrudhiHomePage } from "@/components/samrudhi/home-page";
import {
  CONSTRUCTION_MEDIA_CATEGORIES,
  CONSTRUCTION_PHOTOS,
  CONSTRUCTION_VIDEOS,
} from "@/lib/construction-media";

vi.mock("@tanstack/react-router", () => ({
  useRouterState: (options: { select: (state: { location: { pathname: string } }) => unknown }) =>
    options.select({ location: { pathname: "/" } }),
}));

describe("WhatsApp quotation flow", () => {
  it("opens a prefilled WhatsApp request and keeps turnkey construction as a service", async () => {
    render(<SamrudhiHomePage />);
    const form = document.getElementById("quote") as HTMLFormElement;
    const hero = screen.getByRole("region", { name: "Samrudhi Constructions hero slideshow" });
    let projects: HTMLElement | null = null;
    let videoGallery: HTMLElement | null = null;
    await waitFor(() => {
      projects = document.getElementById("projects");
      videoGallery = document.getElementById("video-showcase");
      if (!projects || !videoGallery) throw new Error("The project galleries were not rendered.");
    });
    if (!projects || !videoGallery) throw new Error("The project galleries were not rendered.");
    if (!projects || !videoGallery) throw new Error("The project galleries were not rendered.");

    const allWorkButton = Array.from(projects.querySelectorAll("button")).find(
      (button) => button.textContent?.trim() === "ALL WORK",
    );
    expect(allWorkButton?.getAttribute("aria-pressed")).toBe("true");
    expect(
      Array.from(projects.querySelectorAll("button")).filter((button) =>
        CONSTRUCTION_MEDIA_CATEGORIES.some(
          (category) => button.textContent?.trim() === category.title,
        ),
      ),
    ).toHaveLength(0);
    expect(projects.querySelectorAll(".project-photo-card")).toHaveLength(
      CONSTRUCTION_PHOTOS.length,
    );
    expect(videoGallery.querySelectorAll(".showcase-video-card")).toHaveLength(
      CONSTRUCTION_VIDEOS.length,
    );

    expect(hero.querySelector("img.hero-slide-image")).toHaveAttribute(
      "src",
      "/assets/samrudhi/hero/residential-house-exterior.jpeg",
    );
    expect(within(hero).getByRole("group", { name: "Slideshow controls" })).toBeInTheDocument();
    expect(screen.queryByText("Compare the scope. Confirm every detail.")).not.toBeInTheDocument();
    expect(document.getElementById("packages")).toBeNull();
    expect(document.getElementById("testimonials")).toBeNull();
    expect(screen.queryByText("Customer stories")).not.toBeInTheDocument();
    expect(screen.queryByText("No customer reviews have been added yet.")).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Turnkey Construction" })).toBeInTheDocument();
    expect(document.getElementById("services")).not.toBeNull();
    expect(document.getElementById("projects")).not.toBeNull();
    expect(document.getElementById("about")).toBeNull();
    expect(
      screen.queryByText("A construction partner for your next chapter."),
    ).not.toBeInTheDocument();
    expect(document.querySelector(".about-photo-grid")).toBeNull();
    expect(screen.queryByRole("link", { name: "About" })).not.toBeInTheDocument();
    const instagramLinks = screen.getAllByRole("link", { name: /Instagram/i });
    expect(instagramLinks).toHaveLength(4);
    for (const link of instagramLinks) {
      expect(link).toHaveAttribute("href", "https://www.instagram.com/samrudhiconstructions/");
      expect(link).toHaveAttribute("target", "_blank");
    }

    fireEvent.change(within(form).getByRole("textbox", { name: "Customer name" }), {
      target: { value: "Asha Rao" },
    });
    fireEvent.change(within(form).getByRole("textbox", { name: "Contact number" }), {
      target: { value: "+91 98765 43210" },
    });
    fireEvent.change(within(form).getByRole("textbox", { name: "Email" }), {
      target: { value: "asha@example.com" },
    });
    fireEvent.change(within(form).getByRole("textbox", { name: "Project location" }), {
      target: { value: "Mysuru" },
    });
    fireEvent.change(within(form).getByRole("textbox", { name: "Plot size" }), {
      target: { value: "30 x 40 ft" },
    });
    fireEvent.change(within(form).getByRole("spinbutton", { name: "Estimated budget (₹)" }), {
      target: { value: "12000000" },
    });

    fireEvent.click(within(form).getByRole("combobox", { name: "Construction type" }));
    fireEvent.click(screen.getByRole("option", { name: "Residential house" }));
    fireEvent.click(within(form).getByRole("combobox", { name: "Number of floors" }));
    fireEvent.click(screen.getByRole("option", { name: "2 floors" }));

    const openWhatsApp = vi.spyOn(window, "open").mockImplementation(() => null);
    fireEvent.click(within(form).getByRole("button", { name: /Get instant quotation/i }));

    expect(openWhatsApp).toHaveBeenCalledOnce();
    const whatsappUrl = new URL(String(openWhatsApp.mock.calls[0]?.[0]));
    expect(whatsappUrl.origin + whatsappUrl.pathname).toBe("https://wa.me/919620025346");
    const message = whatsappUrl.searchParams.get("text") ?? "";
    expect(message).toContain("Name: Asha Rao");
    expect(message).toContain("Phone: +91 98765 43210");
    expect(message).toContain("Email: asha@example.com");
    expect(message).toContain("Location: Mysuru");
    expect(message).toContain("Plot Size: 30 x 40 ft");
    expect(message).toContain("Construction Type: Residential house");
    expect(message).toContain("Number of Floors: 2");
    expect(message).toContain("Estimated Budget: ₹1,20,00,000");
    expect(message).not.toContain("Package");
    expect(screen.getByRole("status")).toHaveTextContent(
      "WhatsApp will open. Please press Send to submit your enquiry.",
    );
  }, 15_000);
});
