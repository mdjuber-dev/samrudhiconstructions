import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { WelcomeSplash } from "@/components/samrudhi/welcome-splash";
import { RESIDENTIAL_INTERIOR_WALKTHROUGH } from "@/lib/construction-media";
import { WELCOME_INTRO_DISMISSED_EVENT } from "@/lib/welcome-intro";

const INTRO_SESSION_KEY = "samrudhi.welcome-intro-seen";

describe("Samrudhi welcome splash", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    vi.useRealTimers();
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("can be skipped and records that it has been shown for the session", () => {
    vi.useFakeTimers();
    const onIntroDismissed = vi.fn();
    window.addEventListener(WELCOME_INTRO_DISMISSED_EVENT, onIntroDismissed);
    render(<WelcomeSplash />);

    fireEvent.click(screen.getByRole("button", { name: "Skip intro" }));

    expect(document.getElementById("welcome-splash")).toHaveClass("is-dismissed");
    expect(window.sessionStorage.getItem(INTRO_SESSION_KEY)).toBe("true");
    expect(onIntroDismissed).toHaveBeenCalledOnce();
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(6000));
    expect(onIntroDismissed).toHaveBeenCalledOnce();
    window.removeEventListener(WELCOME_INTRO_DISMISSED_EVENT, onIntroDismissed);
  });

  it("automatically closes after the short welcome animation", () => {
    vi.useFakeTimers();
    render(<WelcomeSplash />);

    act(() => vi.advanceTimersByTime(5199));
    expect(document.getElementById("welcome-splash")).not.toHaveClass("is-dismissed");

    act(() => vi.advanceTimersByTime(1));
    expect(document.getElementById("welcome-splash")).toHaveClass("is-dismissed");

    vi.useRealTimers();
  });

  it("does not display again after it has already been seen in the session", () => {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, "true");
    const { container } = render(<WelcomeSplash />);

    expect(document.getElementById("welcome-splash")).toHaveClass("is-dismissed");
    const video = container.querySelector("video");
    expect(video).toHaveAttribute("src", RESIDENTIAL_INTERIOR_WALKTHROUGH.src);
    expect(video).toHaveAttribute("poster", RESIDENTIAL_INTERIOR_WALKTHROUGH.poster);
    expect(video).toHaveProperty("muted", true);
    expect(video).toHaveProperty("loop", true);
    expect(video).toHaveProperty("playsInline", true);
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
  });

  it("keeps the poster without autoplay when reduced motion is enabled", () => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    Object.defineProperty(mediaQuery, "matches", { configurable: true, value: true });
    vi.spyOn(window, "matchMedia").mockReturnValue(mediaQuery);
    const { container } = render(<WelcomeSplash />);

    expect(container.querySelector("video")).toHaveAttribute(
      "poster",
      RESIDENTIAL_INTERIOR_WALKTHROUGH.poster,
    );
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
  });
});
