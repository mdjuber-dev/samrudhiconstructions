import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import {
  CONSTRUCTION_PHOTOS,
  CONSTRUCTION_VIDEOS,
  RESIDENTIAL_INTERIOR_WALKTHROUGH,
} from "@/lib/construction-media";
import { HERO_SLIDES } from "@/lib/hero-slides";

describe("client-supplied construction photographs", () => {
  it("includes the new residential, roadwork, and layout photographs in matching galleries", () => {
    const newPhotoIds = new Set([
      "interior-double-height-living-room",
      "interior-dining-area",
      "interior-living-room-tv-wall",
      "road-surfacing-site",
      "layout-road-base-preparation",
      "layout-road-asphalt-work",
      "layout-road-concrete-finishing",
      "layout-site-road-development",
    ]);
    const newPhotos = CONSTRUCTION_PHOTOS.filter((photo) => newPhotoIds.has(photo.id));

    expect(newPhotos).toHaveLength(8);
    expect(newPhotos.filter((photo) => photo.category === "layout")).toHaveLength(4);
    expect(newPhotos.find((photo) => photo.id === "road-surfacing-site")?.category).toBe(
      "construction-work",
    );
    expect(
      newPhotos
        .filter((photo) => photo.id.startsWith("interior-"))
        .every((photo) => photo.category === "residential"),
    ).toBe(true);
  });

  it("uses unique, descriptive local assets for every gallery and hero photo", () => {
    const photoSources = CONSTRUCTION_PHOTOS.map((photo) => photo.src);

    expect(new Set(photoSources).size).toBe(CONSTRUCTION_PHOTOS.length);
    expect(HERO_SLIDES.length).toBeGreaterThan(1);

    for (const photo of CONSTRUCTION_PHOTOS) {
      expect(photo.alt.trim()).not.toBe("");
      expect(photo.title.trim()).not.toBe("");
      expect(photo.src).toMatch(/^\/assets\/samrudhi\//);
      expect(existsSync(resolve(process.cwd(), "public", photo.src.slice(1)))).toBe(true);
    }

    for (const slide of HERO_SLIDES.filter((item) => item.kind !== "video")) {
      expect(photoSources).toContain(slide.src);
    }

    const videoSlide = HERO_SLIDES.find((slide) => slide.kind === "video");
    expect(videoSlide).toMatchObject({
      src: RESIDENTIAL_INTERIOR_WALKTHROUGH.src,
      poster: RESIDENTIAL_INTERIOR_WALKTHROUGH.poster,
      caption: "Residential Interior Walkthrough",
    });
    expect(
      existsSync(resolve(process.cwd(), "public", RESIDENTIAL_INTERIOR_WALKTHROUGH.src.slice(1))),
    ).toBe(true);
    expect(
      existsSync(
        resolve(process.cwd(), "public", RESIDENTIAL_INTERIOR_WALKTHROUGH.poster.slice(1)),
      ),
    ).toBe(true);
  });

  it("uses unique local video files and poster images for client footage", () => {
    expect(CONSTRUCTION_VIDEOS.length).toBeGreaterThan(0);
    expect(new Set(CONSTRUCTION_VIDEOS.map((video) => video.src)).size).toBe(
      CONSTRUCTION_VIDEOS.length,
    );
    expect(new Set(CONSTRUCTION_VIDEOS.map((video) => video.poster)).size).toBe(
      CONSTRUCTION_VIDEOS.length,
    );

    for (const video of CONSTRUCTION_VIDEOS) {
      expect(video.src).toMatch(/^\/assets\/samrudhi\/videos\//);
      expect(video.poster).toMatch(/^\/assets\/samrudhi\/videos\/posters\//);
      expect(video.type).toBe("video/mp4");
      expect(existsSync(resolve(process.cwd(), "public", video.src.slice(1)))).toBe(true);
      expect(existsSync(resolve(process.cwd(), "public", video.poster.slice(1)))).toBe(true);
    }
  });
});
