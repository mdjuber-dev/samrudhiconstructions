import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Images, Play, Video } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  CONSTRUCTION_MEDIA_CATEGORIES,
  CONSTRUCTION_PHOTOS,
  CONSTRUCTION_VIDEOS,
  CONSTRUCTION_VIDEO_CATEGORY_LABELS,
  type ConstructionMediaCategory,
  type ConstructionPhoto,
  type ConstructionVideo,
} from "@/lib/construction-media";
import { CATEGORY_ILLUSTRATIONS } from "@/lib/construction-visuals";

function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
  headingClassName = "",
}: {
  eyebrow: string;
  title: string;
  text: string;
  light?: boolean;
  headingClassName?: string;
}) {
  return (
    <div className={`mb-9 max-w-2xl ${light ? "text-primary-foreground" : ""}`}>
      <p className={`section-kicker ${light ? "text-secondary" : ""}`}>{eyebrow}</p>
      <h2
        className={`section-heading mt-3 ${light ? "text-primary-foreground" : ""} ${headingClassName}`}
      >
        {title}
      </h2>
      <p
        className={`mt-4 max-w-xl text-sm leading-relaxed sm:text-base ${light ? "text-primary-foreground/80" : "text-muted-foreground"}`}
      >
        {text}
      </p>
    </div>
  );
}

function getCategoryTitle(category: ConstructionMediaCategory) {
  return CONSTRUCTION_MEDIA_CATEGORIES.find((item) => item.id === category)?.title ?? category;
}

function useMarqueeVisibility() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry?.isIntersecting ?? false);
      },
      { rootMargin: "120px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

function PhotoTrack({
  photos,
  direction,
  onSelect,
}: {
  photos: readonly ConstructionPhoto[];
  direction: "left" | "right";
  onSelect: (photo: ConstructionPhoto) => void;
}) {
  const { ref, isVisible } = useMarqueeVisibility();
  const copies = [false, true];

  return (
    <div
      aria-label={
        direction === "left"
          ? "Project photographs moving right to left"
          : "Project photographs moving left to right"
      }
      className={`showcase-marquee ${isVisible ? "is-visible" : ""}`}
      ref={ref}
      role="region"
    >
      <div className={`showcase-track showcase-track-${direction}`}>
        {copies.map((isDuplicate) => (
          <div aria-hidden={isDuplicate} className="showcase-track-set" key={String(isDuplicate)}>
            {photos.map((photo) => (
              <button
                aria-label={`View ${photo.title} in ${getCategoryTitle(photo.category)}`}
                className="showcase-photo-card"
                key={`${isDuplicate ? "copy-" : ""}${photo.id}`}
                onClick={() => onSelect(photo)}
                tabIndex={isDuplicate ? -1 : undefined}
                type="button"
              >
                <img
                  alt={isDuplicate ? "" : photo.alt}
                  decoding="async"
                  loading="lazy"
                  src={photo.src}
                />
                <span className="showcase-photo-caption">
                  <span>{getCategoryTitle(photo.category)}</span>
                  <strong>{photo.title}</strong>
                </span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function PhotoLightbox({
  photos,
  selectedIndex,
  onSelectIndex,
  onClose,
}: {
  photos: readonly ConstructionPhoto[];
  selectedIndex: number | null;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}) {
  const photo = selectedIndex === null ? undefined : photos[selectedIndex];

  useEffect(() => {
    if (selectedIndex === null || photos.length < 2) return;
    const activeIndex = selectedIndex;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowRight") onSelectIndex((activeIndex + 1) % photos.length);
      if (event.key === "ArrowLeft")
        onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onSelectIndex, photos.length, selectedIndex]);

  return (
    <Dialog
      open={photo !== undefined}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="showcase-dialog max-w-5xl border-0 bg-primary p-3 text-primary-foreground sm:p-5">
        {photo ? (
          <>
            <DialogTitle className="sr-only">{photo.title}</DialogTitle>
            <DialogDescription className="sr-only">{photo.description}</DialogDescription>
            <img
              alt={photo.alt}
              className="max-h-[72vh] w-full rounded-lg object-contain"
              decoding="async"
              src={photo.src}
            />
            <div className="flex flex-col gap-4 px-2 pb-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
                  {getCategoryTitle(photo.category)}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold">{photo.title}</h3>
                <p className="mt-1 max-w-2xl text-sm text-primary-foreground/75">
                  {photo.description}
                </p>
              </div>
              {photos.length > 1 ? (
                <div className="flex shrink-0 gap-2" aria-label="Photo navigation" role="group">
                  <Button
                    aria-label="Previous photograph"
                    className="size-11"
                    onClick={() =>
                      onSelectIndex(((selectedIndex ?? 0) - 1 + photos.length) % photos.length)
                    }
                    size="icon"
                    variant="outline"
                  >
                    <ChevronLeft />
                  </Button>
                  <Button
                    aria-label="Next photograph"
                    className="size-11"
                    onClick={() => onSelectIndex(((selectedIndex ?? 0) + 1) % photos.length)}
                    size="icon"
                    variant="outline"
                  >
                    <ChevronRight />
                  </Button>
                </div>
              ) : null}
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

export function WorkInMotionSection({
  photos = CONSTRUCTION_PHOTOS,
}: {
  photos?: readonly ConstructionPhoto[];
}) {
  const [selectedPhoto, setSelectedPhoto] = useState<ConstructionPhoto | null>(null);
  const firstRowPhotos =
    photos.length >= 8 ? photos.slice(0, Math.ceil(photos.length / 2)) : photos;
  const secondRowPhotos = photos.length >= 8 ? photos.slice(firstRowPhotos.length).reverse() : [];

  return (
    <section className="showcase-section overflow-hidden bg-background" id="work-in-motion">
      <div className="site-container">
        <SectionHeading
          eyebrow="Client-provided photo gallery"
          title="OUR WORK IN MOTION"
          text="Client-provided construction photographs. Building Dreams Across Karnataka."
        />
      </div>
      {photos.length > 0 ? (
        <div className="grid gap-4">
          <PhotoTrack direction="left" onSelect={setSelectedPhoto} photos={firstRowPhotos} />
          {secondRowPhotos.length > 0 ? (
            <PhotoTrack direction="right" onSelect={setSelectedPhoto} photos={secondRowPhotos} />
          ) : null}
        </div>
      ) : (
        <div className="site-container">
          <div className="showcase-empty-state">
            <span className="showcase-empty-icon">
              <Images aria-hidden="true" />
            </span>
            <div>
              <h3>Client-provided construction photos are on the way</h3>
              <p>Client-provided construction photographs will appear here when available.</p>
            </div>
          </div>
        </div>
      )}
      <PhotoLightbox
        onClose={() => setSelectedPhoto(null)}
        onSelectIndex={(index) => setSelectedPhoto(photos[index] ?? null)}
        photos={photos}
        selectedIndex={
          selectedPhoto ? photos.findIndex((photo) => photo.id === selectedPhoto.id) : null
        }
      />
    </section>
  );
}

export function ProjectPhotoGallery({
  photos = CONSTRUCTION_PHOTOS,
}: {
  photos?: readonly ConstructionPhoto[];
}) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <>
      <div
        aria-label="Client-provided construction photographs"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        role="group"
      >
        {photos.map((photo) => (
          <button
            aria-label={`View ${photo.title} in ${getCategoryTitle(photo.category)}`}
            className="project-photo-card"
            key={photo.id}
            onClick={() =>
              setSelectedIndex(photos.findIndex((candidate) => candidate.id === photo.id))
            }
            type="button"
          >
            <img alt={photo.alt} decoding="async" loading="lazy" src={photo.src} />
            <span className="project-photo-caption">
              <span>{getCategoryTitle(photo.category)}</span>
              <strong>{photo.title}</strong>
            </span>
          </button>
        ))}
      </div>
      <PhotoLightbox
        onClose={() => setSelectedIndex(null)}
        onSelectIndex={setSelectedIndex}
        photos={photos}
        selectedIndex={selectedIndex}
      />
    </>
  );
}

function VideoPlayerDialog({
  video,
  onClose,
}: {
  video: ConstructionVideo | null;
  onClose: () => void;
}) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [video?.id]);

  return (
    <Dialog
      open={video !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="showcase-dialog w-[calc(100vw-1rem)] max-w-6xl border-0 bg-primary p-3 text-primary-foreground sm:p-5">
        {video ? (
          <>
            <DialogTitle className="font-display text-2xl font-semibold">{video.title}</DialogTitle>
            <DialogDescription className="text-primary-foreground/75">
              {video.description}
            </DialogDescription>
            <video
              className="max-h-[72dvh] w-full rounded-lg bg-black object-contain"
              autoPlay
              controls
              muted
              onError={() => setHasError(true)}
              playsInline
              poster={video.poster}
              preload="none"
            >
              <source src={video.src} type={video.type} />
              Your browser could not load this video. Please try another browser or contact Samrudhi
              Constructions.
            </video>
            {hasError ? (
              <p className="text-sm text-secondary" role="alert">
                This video could not be loaded. Please try again later or contact Samrudhi
                Constructions.
              </p>
            ) : null}
            <p className="text-xs text-primary-foreground/70">
              {CONSTRUCTION_VIDEO_CATEGORY_LABELS[video.category]}
            </p>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

export function VideoShowcaseSection({
  videos = CONSTRUCTION_VIDEOS,
}: {
  videos?: readonly ConstructionVideo[];
}) {
  const [selectedVideo, setSelectedVideo] = useState<ConstructionVideo | null>(null);

  return (
    <section className="showcase-section bg-primary text-primary-foreground" id="video-showcase">
      <div className="site-container">
        <SectionHeading
          eyebrow="Construction videos"
          title="SEE OUR WORK IN ACTION"
          text="Watch the work, experience the quality, and explore our construction activities."
          light
          headingClassName="showcase-video-heading"
        />
        {videos.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <button
                className="showcase-video-card group"
                key={video.id}
                onClick={() => setSelectedVideo(video)}
                type="button"
              >
                <span className="showcase-video-poster">
                  <img alt="" decoding="async" loading="lazy" src={video.poster} />
                  <span className="showcase-play-button">
                    <Play aria-hidden="true" fill="currentColor" />
                  </span>
                </span>
                <span className="block p-5 text-left">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                    {CONSTRUCTION_VIDEO_CATEGORY_LABELS[video.category]}
                  </span>
                  <span className="mt-2 block font-display text-2xl font-semibold">
                    {video.title}
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-primary-foreground/75">
                    {video.description}
                  </span>
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="showcase-empty-state showcase-empty-state-dark">
            <span className="showcase-empty-icon">
              <Video aria-hidden="true" />
            </span>
            <div>
              <h3>Construction films are coming soon</h3>
              <p>
                Approved Samrudhi footage will appear here with an on-demand player and poster
                images.
              </p>
            </div>
          </div>
        )}
      </div>
      <VideoPlayerDialog onClose={() => setSelectedVideo(null)} video={selectedVideo} />
    </section>
  );
}

export function ProjectCategoryGalleries({
  photos = CONSTRUCTION_PHOTOS,
  videos = CONSTRUCTION_VIDEOS,
}: {
  photos?: readonly ConstructionPhoto[];
  videos?: readonly ConstructionVideo[];
}) {
  const [lightboxPhotos, setLightboxPhotos] = useState<readonly ConstructionPhoto[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  function openGallery(categoryPhotos: readonly ConstructionPhoto[]) {
    setLightboxPhotos(categoryPhotos);
    setSelectedIndex(0);
  }

  return (
    <section className="showcase-section bg-muted" id="project-galleries">
      <div className="site-container">
        <SectionHeading
          eyebrow="Explore by category"
          title="EVERY PROJECT TELLS A STORY"
          text="Browse client-provided construction photographs by the visible kind of work. Project locations and completion status are unconfirmed."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CONSTRUCTION_MEDIA_CATEGORIES.map((category) => {
            const categoryPhotos = photos.filter((photo) => photo.category === category.id);
            const hasRelatedVideo = videos.some((video) => video.category === category.id);
            const illustration = CATEGORY_ILLUSTRATIONS[category.id];

            return (
              <article className="showcase-category-card" key={category.id}>
                <div className="showcase-category-visual">
                  {categoryPhotos[0] ? (
                    <img
                      alt={categoryPhotos[0].alt}
                      decoding="async"
                      loading="lazy"
                      src={categoryPhotos[0].src}
                    />
                  ) : (
                    <>
                      <img
                        alt={illustration.alt}
                        decoding="async"
                        loading="lazy"
                        src={illustration.src}
                      />
                      <span className="illustrative-image-label">Illustrative image</span>
                    </>
                  )}
                  {hasRelatedVideo ? (
                    <a className="showcase-video-tag" href="#video-showcase">
                      <Video aria-hidden="true" /> Video
                    </a>
                  ) : null}
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl font-semibold text-primary">
                    {category.title}
                  </h3>
                  <p className="mt-2 min-h-12 text-sm leading-relaxed text-muted-foreground">
                    {category.description}
                  </p>
                  {categoryPhotos.length > 0 ? (
                    <Button
                      className="mt-4 w-full"
                      onClick={() => openGallery(categoryPhotos)}
                      variant="outline"
                    >
                      View Gallery <ArrowRight aria-hidden="true" />
                    </Button>
                  ) : (
                    <Button className="mt-4 w-full" disabled variant="outline">
                      Gallery coming soon
                    </Button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <PhotoLightbox
        onClose={() => setSelectedIndex(null)}
        onSelectIndex={setSelectedIndex}
        photos={lightboxPhotos}
        selectedIndex={selectedIndex}
      />
    </section>
  );
}
