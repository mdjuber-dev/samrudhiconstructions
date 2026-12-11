import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  ProjectCategoryGalleries,
  VideoShowcaseSection,
  WorkInMotionSection,
} from "@/components/samrudhi/work-showcase";
import {
  CONSTRUCTION_MEDIA_CATEGORIES,
  CONSTRUCTION_PHOTOS,
  type ConstructionPhoto,
  type ConstructionVideo,
} from "@/lib/construction-media";

const photos: ConstructionPhoto[] = [
  {
    id: "home-frame",
    src: "/assets/construction/residential/home-frame.webp",
    alt: "Residential frame under construction",
    title: "Residential frame",
    description: "A verified home construction photo.",
    category: "residential",
  },
  {
    id: "site-work",
    src: "/assets/construction/excavation/site-work.webp",
    alt: "Excavation work at a project site",
    title: "Site progress",
    description: "A verified site progress photo.",
    category: "excavation",
  },
  {
    id: "home-exterior",
    src: "/assets/construction/residential/home-exterior.webp",
    alt: "Completed residential exterior",
    title: "Home exterior",
    description: "A verified residential project photo.",
    category: "residential",
  },
];

const videos: ConstructionVideo[] = [
  {
    id: "home-build",
    src: "/assets/construction/videos/home-build.mp4",
    poster: "/assets/construction/gallery/home-build-poster.webp",
    type: "video/mp4",
    title: "Building a home",
    description: "A verified construction video.",
    category: "residential",
  },
];

describe("Samrudhi work showcase", () => {
  it("renders the construction videos heading in pure white", () => {
    render(<VideoShowcaseSection videos={videos} />);

    expect(
      screen.getByRole("heading", { name: "SEE OUR WORK IN ACTION" }),
    ).toHaveClass("showcase-video-heading");
  });

  it("uses an honest empty state when approved project photos and videos are unavailable", () => {
    const { unmount } = render(<WorkInMotionSection photos={[]} />);
    expect(
      screen.getByText("Client-provided construction photos are on the way"),
    ).toBeInTheDocument();
    unmount();

    const { unmount: unmountVideos } = render(<VideoShowcaseSection videos={[]} />);
    expect(screen.getByText("Construction films are coming soon")).toBeInTheDocument();
    unmountVideos();

    render(<ProjectCategoryGalleries photos={[]} videos={[]} />);
    expect(
      screen.getByRole("heading", { name: "EVERY PROJECT TELLS A STORY" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Gallery coming soon" })).toHaveLength(8);
    expect(screen.getAllByText("Illustrative image")).toHaveLength(8);
    expect(screen.getAllByRole("img", { name: /Illustrative/ })).toHaveLength(8);
  });

  it("shows every photo without category filters and opens a navigable lightbox", () => {
    render(<WorkInMotionSection photos={photos} />);

    expect(screen.queryByRole("button", { name: "ALL WORK" })).toBeNull();
    for (const category of CONSTRUCTION_MEDIA_CATEGORIES) {
      expect(screen.queryByRole("button", { name: new RegExp(`^${category.title}$`) })).toBeNull();
    }
    expect(
      screen.getByRole("button", { name: "View Site progress in JCB & Excavation" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "View Residential frame in Residential Construction" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "View Home exterior in Residential Construction" }),
    ).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("button", { name: "View Residential frame in Residential Construction" }),
    );
    expect(
      within(screen.getByRole("dialog")).getByRole("heading", {
        level: 3,
        name: "Residential frame",
      }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next photograph" }));
    expect(
      within(screen.getByRole("dialog")).getByRole("heading", { level: 3, name: "Site progress" }),
    ).toBeInTheDocument();
  });

  it("opens a video only after selection and exposes native player controls", () => {
    render(<VideoShowcaseSection videos={videos} />);
    const [video] = videos;
    if (!video) throw new Error("Video fixture is required.");
    const videoCard = screen.getByRole("button", { name: /Building a home/ });

    expect(videoCard).toBeInTheDocument();
    expect(videoCard.querySelector("img")).toHaveAttribute("src", video.poster);
    expect(document.querySelector("video")).not.toBeInTheDocument();
    fireEvent.click(videoCard);

    const player = document.querySelector("video");
    if (!player) throw new Error("Video player was not rendered.");
    expect(player).toHaveAttribute("controls");
    expect(player).toHaveAttribute("playsinline");
    expect(player).toHaveProperty("muted", true);
    expect(player).toHaveAttribute("preload", "none");
    expect(within(screen.getByRole("dialog")).getByText("House Construction")).toBeInTheDocument();

    fireEvent.error(player);
    expect(screen.getByRole("alert")).toHaveTextContent("This video could not be loaded.");
  });

  it("opens a category gallery with its approved photo and controls", () => {
    render(<ProjectCategoryGalleries photos={photos} videos={videos} />);
    const residentialCard = screen
      .getByRole("heading", { name: "Residential Construction" })
      .closest("article");

    expect(residentialCard).not.toBeNull();
    fireEvent.click(
      within(residentialCard as HTMLElement).getByRole("button", { name: "View Gallery" }),
    );
    expect(
      within(screen.getByRole("dialog")).getByRole("heading", {
        level: 3,
        name: "Residential frame",
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next photograph" })).toBeInTheDocument();
  });

  it("includes every new layout-development photograph in its category lightbox", () => {
    const layoutPhotos = CONSTRUCTION_PHOTOS.filter((photo) => photo.id.startsWith("layout-"));
    expect(layoutPhotos).toHaveLength(4);
    const firstLayoutPhoto = layoutPhotos[0];
    if (!firstLayoutPhoto) throw new Error("Layout-development photos were not configured.");
    render(<ProjectCategoryGalleries />);

    const layoutCard = screen
      .getByRole("heading", { name: "Layout Development" })
      .closest("article");
    if (!layoutCard) throw new Error("The layout-development gallery card was not rendered.");
    expect(layoutCard.querySelector("img")).toHaveAttribute("src", layoutPhotos[0]?.src);

    fireEvent.click(within(layoutCard).getByRole("button", { name: "View Gallery" }));
    for (const photo of layoutPhotos) {
      expect(
        within(screen.getByRole("dialog")).getByRole("heading", {
          level: 3,
          name: photo.title,
        }),
      ).toBeInTheDocument();
      fireEvent.click(screen.getByRole("button", { name: "Next photograph" }));
    }

    expect(
      within(screen.getByRole("dialog")).getByRole("heading", {
        level: 3,
        name: firstLayoutPhoto.title,
      }),
    ).toBeInTheDocument();
  });
});
