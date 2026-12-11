import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ServiceCardGrid } from "@/components/samrudhi/service-cards";

describe("service card visuals", () => {
  it("shows a unique image for every service and labels non-client visuals", () => {
    render(<ServiceCardGrid />);

    const cards = screen.getAllByRole("article");
    const imageSources = cards.map((card) => card.querySelector("img")?.getAttribute("src"));

    expect(cards).toHaveLength(8);
    expect(imageSources.every(Boolean)).toBe(true);
    expect(new Set(imageSources).size).toBe(cards.length);
    expect(screen.getAllByText("Illustrative image")).toHaveLength(7);
    expect(screen.queryByText(/Client photo not supplied/)).not.toBeInTheDocument();
  });
});
