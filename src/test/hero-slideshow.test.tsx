import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/hero-slides", () => ({
  HERO_SLIDES: [
    {
      kind: "video",
      src: "/residential-interior-tour.mp4",
      poster: "/residential-interior-tour.jpg",
      alt: "Residential Interior Walkthrough",
      caption: "Residential Interior Walkthrough",
    },
    { src: "/verified-house.webp", alt: "Client house photograph" },
    { src: "/commercial-building.webp", alt: "Client building facade photograph" },
    { src: "/construction-site.webp", alt: "Client construction activity photograph" },
    { src: "/verified-apartment.webp", alt: "Client residential interior photograph" },
  ],
}));

vi.mock("@/lib/welcome-intro", () => ({
  WELCOME_INTRO_DISMISSED_EVENT: "samrudhi:welcome-intro-dismissed",
}));

vi.mock("@tanstack/react-router", () => ({
  useRouterState: (options: { select: (state: { location: { pathname: string } }) => unknown }) =>
    options.select({ location: { pathname: "/" } }),
}));

import { SamrudhiHomePage } from "@/components/samrudhi/home-page";

afterEach(() => {
  vi.useRealTimers();
});

describe("hero slideshow", () => {
  it("supports manual navigation and advances regular slides every 4.5 seconds", () => {
    vi.useFakeTimers();
    render(<SamrudhiHomePage />);

    const hero = screen.getByRole("region", { name: "Samrudhi Constructions hero slideshow" });
    const controls = within(hero).getByRole("group", { name: "Slideshow controls" });

    fireEvent.click(within(controls).getByRole("button", { name: "Next hero slide" }));
    expect(
      within(controls).getByRole("button", { name: "Show slide 2: Client house photograph" }),
    ).toHaveAttribute("aria-pressed", "true");

    act(() => vi.advanceTimersByTime(4500));
    expect(
      within(controls).getByRole("button", {
        name: "Show slide 3: Client building facade photograph",
      }),
    ).toHaveAttribute("aria-pressed", "true");
  }, 15_000);

  it("shows the walkthrough first and gives it five to six seconds after the intro fades", () => {
    vi.useFakeTimers();
    render(
      <>
        <div className="welcome-splash" id="welcome-splash" />
        <SamrudhiHomePage />
      </>,
    );

    const hero = screen.getByRole("region", { name: "Samrudhi Constructions hero slideshow" });
    const controls = within(hero).getByRole("group", { name: "Choose a hero slide" });
    const firstSlide = within(controls).getByRole("button", {
      name: "Show slide 1: Residential Interior Walkthrough",
    });
    expect(firstSlide).toHaveAttribute("aria-pressed", "true");

    act(() => vi.advanceTimersByTime(10_000));
    expect(firstSlide).toHaveAttribute("aria-pressed", "true");

    act(() => window.dispatchEvent(new Event("samrudhi:welcome-intro-dismissed")));
    act(() => vi.advanceTimersByTime(5999));
    expect(firstSlide).toHaveAttribute("aria-pressed", "true");

    act(() => vi.advanceTimersByTime(1));
    expect(
      within(controls).getByRole("button", { name: "Show slide 2: Client house photograph" }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("autoplays the initial muted walkthrough video with its poster and inline loop", () => {
    render(<SamrudhiHomePage />);

    const hero = screen.getByRole("region", { name: "Samrudhi Constructions hero slideshow" });
    const video = hero.querySelector("video.hero-slide-video");
    if (!video) throw new Error("The walkthrough video slide was not rendered.");
    expect(video).toHaveAttribute("autoplay");
    expect(video).toHaveAttribute("loop");
    expect(video).toHaveProperty("muted", true);
    expect(video).toHaveAttribute("playsinline");
    expect(video).toHaveAttribute("preload", "metadata");
    expect(video).toHaveAttribute("poster", "/residential-interior-tour.jpg");
    expect(screen.getByText("Residential Interior Walkthrough")).toBeInTheDocument();
  });

  it("falls through to the branded background if a slide image cannot load", () => {
    render(<SamrudhiHomePage />);

    const hero = screen.getByRole("region", { name: "Samrudhi Constructions hero slideshow" });
    const video = hero.querySelector("video.hero-slide-video");
    if (!video) throw new Error("The walkthrough video was not rendered.");

    fireEvent.error(video);

    expect(hero.querySelector("img.hero-slide-image")).toHaveAttribute(
      "src",
      "/verified-house.webp",
    );
  });
});
