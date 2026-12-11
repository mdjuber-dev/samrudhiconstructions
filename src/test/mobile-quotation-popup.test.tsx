import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { MobileQuotationPopup } from "@/components/samrudhi/mobile-quotation-popup";

const MOBILE_QUERY = "(max-width: 767px)";
function mockMobileViewport(matches: boolean) {
  const mediaQuery = window.matchMedia(MOBILE_QUERY);
  Object.defineProperty(mediaQuery, "matches", { configurable: true, value: matches });
  vi.spyOn(window, "matchMedia").mockReturnValue(mediaQuery);
}

describe("mobile quotation popup", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("stays closed initially and opens only from a manual trigger", () => {
    mockMobileViewport(true);
    render(
      <MobileQuotationPopup>
        <form aria-label="Quotation form">Quotation fields</form>
      </MobileQuotationPopup>,
    );
    const trigger = screen.getByRole("button", { name: "Get Free Quote" });

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    act(() => {
      vi.advanceTimersByTime(2700);
    });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  it("does not automatically open on desktop and routes mobile quotation links to the popup", () => {
    mockMobileViewport(false);
    const { unmount } = render(
      <>
        <a href="#quote">Get a quotation</a>
        <MobileQuotationPopup>
          <form aria-label="Quotation form">Quotation fields</form>
        </MobileQuotationPopup>
      </>,
    );
    const trigger = screen.getByRole("button", { name: "Get Free Quote" });

    act(() => {
      vi.advanceTimersByTime(2700);
    });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    unmount();
    mockMobileViewport(true);
    render(
      <>
        <a href="#quote">Get a quotation</a>
        <MobileQuotationPopup>
          <form aria-label="Quotation form">Quotation fields</form>
        </MobileQuotationPopup>
      </>,
    );
    const mobileTrigger = screen.getByRole("button", { name: "Get Free Quote" });
    fireEvent.click(screen.getByRole("link", { name: "Get a quotation" }));
    expect(mobileTrigger).toHaveAttribute("aria-expanded", "true");
  });
});
