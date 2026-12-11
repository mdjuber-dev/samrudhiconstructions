import { lazy, Suspense, useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  House,
  Instagram,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ContactShortcuts, SiteFooter, SiteHeader } from "@/components/samrudhi/site-shell";
import { MobileQuotationPopup } from "@/components/samrudhi/mobile-quotation-popup";
import { ServiceCardGrid } from "@/components/samrudhi/service-cards";
import { formatWhatsAppQuotationMessage, whatsappQuotationSchema } from "@/lib/whatsapp-quotation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  COMPANY,
  FAQS,
  HERO_FIRST_VIDEO_INTERVAL_MS,
  HERO_SLIDE_INTERVAL_MS,
  PROCESS_STEPS,
} from "@/lib/samrudhi-content";
import { CONSTRUCTION_PHOTOS } from "@/lib/construction-media";
import { HERO_SLIDES } from "@/lib/hero-slides";
import { WELCOME_INTRO_DISMISSED_EVENT } from "@/lib/welcome-intro";
import { trackEvent } from "@/lib/analytics";

const ProjectPhotoGallery = lazy(() =>
  import("@/components/samrudhi/work-showcase").then((module) => ({
    default: module.ProjectPhotoGallery,
  })),
);
const ProjectCategoryGalleries = lazy(() =>
  import("@/components/samrudhi/work-showcase").then((module) => ({
    default: module.ProjectCategoryGalleries,
  })),
);
const VideoShowcaseSection = lazy(() =>
  import("@/components/samrudhi/work-showcase").then((module) => ({
    default: module.VideoShowcaseSection,
  })),
);
const WorkInMotionSection = lazy(() =>
  import("@/components/samrudhi/work-showcase").then((module) => ({
    default: module.WorkInMotionSection,
  })),
);

function QuoteField({
  children,
  className = "",
  label,
  name,
  ...props
}: React.ComponentProps<typeof Input> & { label: string }) {
  return (
    <label className={`hero-field ${className}`}>
      <span className="field-label">{label}</span>
      <Input aria-label={label} name={name} {...props} />
      {children}
    </label>
  );
}

function QuoteForm({ id = "quote", mobile = false }: { id?: string; mobile?: boolean } = {}) {
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ kind: "error" | "ready"; message: string } | null>(
    null,
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!mobile || !feedback) return;

    const feedbackElement = formRef.current?.querySelector('[role="alert"], [role="status"]');
    if (feedbackElement instanceof HTMLElement) {
      feedbackElement.scrollIntoView({
        block: "nearest",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    }
  }, [feedback, mobile]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitted = new FormData(event.currentTarget);
    const candidate = {
      name: String(submitted.get("name") ?? ""),
      phone: String(submitted.get("phone") ?? ""),
      email: String(submitted.get("email") ?? ""),
      location: String(submitted.get("location") ?? ""),
      plot_size: String(submitted.get("plot_size") ?? ""),
      construction_type: String(submitted.get("construction_type") ?? ""),
      floors: String(submitted.get("floors") ?? ""),
      estimated_budget: String(submitted.get("budget") ?? ""),
    };
    const parsed = whatsappQuotationSchema.safeParse(candidate);
    if (!parsed.success) {
      setWhatsappHref(null);
      setFeedback({
        kind: "error",
        message: parsed.error.issues[0]?.message ?? "Please review the form and try again.",
      });
      return;
    }

    const message = formatWhatsAppQuotationMessage(parsed.data);
    const href = `${COMPANY.whatsappUrl}?text=${encodeURIComponent(message)}`;
    setWhatsappHref(href);
    setFeedback({
      kind: "ready",
      message: "WhatsApp will open. Please press Send to submit your enquiry.",
    });
    trackEvent("generate_lead", {
      form_type: "quotation",
      method: "whatsapp",
    });
    window.open(href, "_blank", "noopener,noreferrer");
  }

  function handleInputChange() {
    if (feedback?.kind === "error") setFeedback(null);
    setWhatsappHref(null);
  }

  return (
    <form
      className={`hero-quote relative rounded-lg p-4 sm:p-5${mobile ? " mobile-quote-form" : " hero-quote-desktop"}`}
      id={id}
      onChange={handleInputChange}
      onSubmit={handleSubmit}
      ref={formRef}
    >
      <div
        className={`mb-3 flex items-start justify-between gap-3${mobile ? " mobile-quote-header" : ""}`}
      >
        <div className="min-w-0">
          {!mobile ? <p className="section-kicker">Your project starts here</p> : null}
          <h2 className="mt-1 font-display text-2xl font-semibold leading-tight text-primary sm:text-3xl">
            {mobile ? "Get an Instant Quotation" : "Get an instant quotation"}
          </h2>
        </div>
        {!mobile ? (
          <span className="mt-1 grid size-9 shrink-0 place-items-center border border-secondary/70 bg-accent text-primary">
            <Ruler aria-hidden="true" className="size-4" />
          </span>
        ) : null}
      </div>
      <p className="mb-4 text-xs leading-relaxed text-muted-foreground">
        {mobile
          ? "Tell us about your dream project."
          : "Share your project details and continue in WhatsApp. Final pricing and scope will be confirmed by the Samrudhi team."}
      </p>
      <div
        className={`grid grid-cols-2 gap-x-3 gap-y-2.5${mobile ? " mobile-quote-fields-grid" : ""}`}
      >
        <QuoteField
          autoComplete="name"
          label="Customer name"
          maxLength={100}
          name="name"
          placeholder="Your name"
          required
        />
        <QuoteField
          autoComplete="tel"
          label="Contact number"
          maxLength={20}
          name="phone"
          placeholder="10-digit number"
          required
          type="tel"
        />
        <QuoteField
          autoComplete="email"
          className="col-span-2 sm:col-span-1"
          label="Email"
          maxLength={254}
          name="email"
          placeholder="you@example.com"
          required
          type="email"
        />
        <QuoteField
          autoComplete="address-level2"
          className="col-span-2 sm:col-span-1"
          label="Project location"
          maxLength={120}
          name="location"
          placeholder="Town or district"
          required
        />
        <QuoteField
          label="Plot size"
          maxLength={80}
          name="plot_size"
          placeholder="e.g. 30 x 40 ft"
          required
        />
        <label className="hero-field">
          <span className="field-label">Construction type</span>
          <Select name="construction_type" required>
            <SelectTrigger aria-label="Construction type" className="bg-background">
              <SelectValue placeholder="Select a type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="residential">Residential house</SelectItem>
              <SelectItem value="rental">Rental house</SelectItem>
              <SelectItem value="commercial">Commercial</SelectItem>
              <SelectItem value="turnkey">Complete turnkey</SelectItem>
              <SelectItem value="excavation">JCB &amp; excavation</SelectItem>
              <SelectItem value="ready-mix-concrete">Ready mix concrete</SelectItem>
              <SelectItem value="layout-development">Layout development</SelectItem>
              <SelectItem value="renovation">Renovation</SelectItem>
              <SelectItem value="other">Other service</SelectItem>
            </SelectContent>
          </Select>
        </label>
        <label className="hero-field">
          <span className="field-label">Number of floors</span>
          <Select name="floors" required>
            <SelectTrigger aria-label="Number of floors" className="bg-background">
              <SelectValue placeholder="Choose floors" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 floor</SelectItem>
              <SelectItem value="2">2 floors</SelectItem>
              <SelectItem value="3">3 floors</SelectItem>
              <SelectItem value="4">4 floors</SelectItem>
              <SelectItem value="5+">5 or more floors</SelectItem>
              <SelectItem value="undecided">Not decided</SelectItem>
            </SelectContent>
          </Select>
        </label>
        <QuoteField
          label={`Estimated budget (\u20B9)`}
          max="1000000000"
          min="0"
          name="budget"
          placeholder="Enter your budget"
          required
          step="1000"
          type="number"
        />
      </div>
      <Button
        className={`mt-4 w-full${mobile ? " mobile-quote-submit" : ""}`}
        size="lg"
        type="submit"
      >
        Get instant quotation
        <ArrowRight aria-hidden="true" />
      </Button>
      <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
        WhatsApp will open. Please press Send to submit your enquiry.
      </p>
      {feedback?.kind === "error" ? (
        <p
          className="mt-3 border border-destructive/30 bg-destructive/5 p-3 text-xs leading-relaxed text-destructive"
          role="alert"
        >
          {feedback.message}
        </p>
      ) : null}
      {feedback?.kind === "ready" && whatsappHref ? (
        <div className="mt-3 border border-primary/20 bg-accent p-3" role="status">
          <p className="text-sm font-semibold text-primary">{feedback.message}</p>
          <a
            className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4"
            href={whatsappHref}
            rel="noreferrer"
            target="_blank"
          >
            <MessageCircle aria-hidden="true" /> Open WhatsApp if it did not open automatically
          </a>
        </div>
      ) : null}
    </form>
  );
}

function HeroSlideMedia({
  className,
  fetchPriority,
  isActive = false,
  onError,
  shouldPlayVideo = false,
  slide,
}: {
  className: string;
  fetchPriority?: "high" | "auto";
  isActive?: boolean;
  onError: () => void;
  shouldPlayVideo?: boolean;
  slide: (typeof HERO_SLIDES)[number];
}) {
  const mediaClassName = `hero-slide-image ${className}`;

  if (slide.kind === "video") {
    return (
      <video
        autoPlay={isActive && shouldPlayVideo}
        className={`${mediaClassName} hero-slide-video`}
        fetchPriority={isActive ? "high" : "auto"}
        loop
        muted
        onError={onError}
        playsInline
        poster={slide.poster}
        preload={isActive && shouldPlayVideo ? "metadata" : "none"}
        src={slide.src}
        style={{ objectPosition: slide.objectPosition }}
      />
    );
  }

  return (
    <img
      alt=""
      className={mediaClassName}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={onError}
      src={slide.src}
      style={{ objectPosition: slide.objectPosition }}
    />
  );
}

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [previousSlide, setPreviousSlide] = useState<(typeof HERO_SLIDES)[number]>();
  const [failedSlides, setFailedSlides] = useState<string[]>([]);
  const [canPlayHeroVideo, setCanPlayHeroVideo] = useState(false);
  const activeSlideRef = useRef(0);
  const currentSlide = HERO_SLIDES[activeSlide];
  const hasUsableSlides = HERO_SLIDES.some((slide) => !failedSlides.includes(slide.src));

  useEffect(() => {
    const intro = document.getElementById("welcome-splash");
    if (!intro || intro.classList.contains("is-dismissed")) {
      setCanPlayHeroVideo(true);
      return;
    }

    const handleIntroDismissed = () => setCanPlayHeroVideo(true);
    window.addEventListener(WELCOME_INTRO_DISMISSED_EVENT, handleIntroDismissed, { once: true });

    return () => window.removeEventListener(WELCOME_INTRO_DISMISSED_EVENT, handleIntroDismissed);
  }, []);

  useEffect(() => {
    if (!previousSlide) return;

    const timeoutId = window.setTimeout(() => setPreviousSlide(undefined), 900);
    return () => window.clearTimeout(timeoutId);
  }, [previousSlide]);

  const moveToSlide = useCallback((index: number) => {
    if (HERO_SLIDES.length === 0) return;

    const nextIndex = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    if (nextIndex === activeSlideRef.current) return;

    const previous = HERO_SLIDES[activeSlideRef.current];
    activeSlideRef.current = nextIndex;
    setPreviousSlide(previous);
    setActiveSlide(nextIndex);
  }, []);

  useEffect(() => {
    if (HERO_SLIDES.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const isInitialVideo = activeSlide === 0 && currentSlide?.kind === "video";
    if (isInitialVideo && !canPlayHeroVideo) return;

    const timeoutId = window.setTimeout(
      () => {
        moveToSlide(activeSlideRef.current + 1);
      },
      isInitialVideo ? HERO_FIRST_VIDEO_INTERVAL_MS : HERO_SLIDE_INTERVAL_MS,
    );

    return () => window.clearTimeout(timeoutId);
  }, [activeSlide, canPlayHeroVideo, currentSlide, moveToSlide]);

  useEffect(() => {
    if (HERO_SLIDES.length < 2) return;

    const nextSlide = HERO_SLIDES[(activeSlide + 1) % HERO_SLIDES.length];
    if (!nextSlide || nextSlide.kind === "video") return;

    const nextImage = new window.Image();
    nextImage.src = nextSlide.src;
  }, [activeSlide]);

  function handleSlideError(source: string) {
    setFailedSlides((failed) => (failed.includes(source) ? failed : [...failed, source]));
    if (HERO_SLIDES[activeSlideRef.current]?.src === source) {
      const nextValidIndex = HERO_SLIDES.findIndex(
        (slide, index) => index !== activeSlideRef.current && !failedSlides.includes(slide.src),
      );
      if (nextValidIndex >= 0) moveToSlide(nextValidIndex);
    }
  }

  return (
    <section
      aria-label="Samrudhi Constructions hero slideshow"
      aria-roledescription={HERO_SLIDES.length > 0 ? "carousel" : undefined}
      className="hero-section"
      id="top"
    >
      <div
        aria-hidden="true"
        className={`hero-photo${!currentSlide || failedSlides.includes(currentSlide.src) ? " hero-photo--fallback" : ""}`}
      >
        {previousSlide && !failedSlides.includes(previousSlide.src) ? (
          <HeroSlideMedia
            className="hero-slide-image--exit"
            key={previousSlide.src}
            onError={() => handleSlideError(previousSlide.src)}
            slide={previousSlide}
          />
        ) : null}
        {currentSlide && !failedSlides.includes(currentSlide.src) ? (
          <HeroSlideMedia
            className={previousSlide ? "hero-slide-image--enter" : ""}
            fetchPriority={activeSlide === 0 ? "high" : "auto"}
            isActive
            key={currentSlide.src}
            onError={() => handleSlideError(currentSlide.src)}
            shouldPlayVideo={canPlayHeroVideo}
            slide={currentSlide}
          />
        ) : null}
        {currentSlide?.kind === "video" && !failedSlides.includes(currentSlide.src) ? (
          <span className="hero-video-caption">{currentSlide.caption}</span>
        ) : null}
      </div>
      <div aria-hidden="true" className="hero-wash" />
      <div className="site-container hero-inner">
        <div className="hero-copy">
          <p className="section-kicker text-secondary">{COMPANY.coverage}</p>
          <h1 className="hero-title mt-3 text-primary-foreground">
            Building Dreams, Creating Value
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/90 sm:text-base">
            From dream homes to commercial developments, Samrudhi Constructions delivers quality
            construction solutions across Karnataka.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Button
              asChild
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
              size="lg"
            >
              <a href="#quote">
                Get instant quotation <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              className="border-primary-foreground/60 bg-primary/30 text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground"
              size="lg"
              variant="outline"
            >
              <a href="#services">
                Explore our construction <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              className="border-primary-foreground/60 bg-primary/30 text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground"
              size="lg"
              variant="outline"
            >
              <a href={COMPANY.whatsappUrl} rel="noreferrer" target="_blank">
                <MessageCircle aria-hidden="true" /> WhatsApp us
              </a>
            </Button>
          </div>
          {hasUsableSlides ? (
            <div
              aria-label="Slideshow controls"
              className="mt-4 flex items-center gap-2"
              role="group"
            >
              <Button
                aria-label="Previous hero slide"
                className="border-primary-foreground/60 bg-primary/30 text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground"
                onClick={() => moveToSlide(activeSlide - 1)}
                size="icon"
                title="Previous slide"
                variant="outline"
              >
                <ChevronLeft aria-hidden="true" />
              </Button>
              <div aria-label="Choose a hero slide" className="flex items-center" role="group">
                {HERO_SLIDES.map((slide, index) => (
                  <Button
                    aria-label={`Show slide ${index + 1}: ${slide.alt}`}
                    aria-pressed={activeSlide === index}
                    className="size-8 min-h-8 min-w-8 p-0 text-primary-foreground hover:bg-primary/50"
                    key={slide.src}
                    onClick={() => moveToSlide(index)}
                    size="icon"
                    title={slide.alt}
                    variant="ghost"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all ${activeSlide === index ? "w-5 bg-secondary" : "w-1.5 bg-primary-foreground/70"}`}
                    />
                  </Button>
                ))}
              </div>
              <Button
                aria-label="Next hero slide"
                className="border-primary-foreground/60 bg-primary/30 text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground"
                onClick={() => moveToSlide(activeSlide + 1)}
                size="icon"
                title="Next slide"
                variant="outline"
              >
                <ChevronRight aria-hidden="true" />
              </Button>
            </div>
          ) : null}
        </div>
        <QuoteForm />
        <MobileQuotationPopup>
          <QuoteForm id="mobile-quote" mobile />
        </MobileQuotationPopup>
      </div>
    </section>
  );
}

function Highlights() {
  const highlights = [
    { label: "Service coverage", value: COMPANY.coverage, icon: MapPin },
    { label: "Your point of contact", value: COMPANY.contactName, icon: Phone },
    { label: "From first request to", value: "Final handover", icon: Check },
  ];

  return (
    <section
      aria-label="Company highlights"
      className="border-b border-border bg-background py-7 sm:py-9"
    >
      <div className="site-container grid grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {highlights.map(({ icon: Icon, label, value }) => (
          <div
            className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-3 py-3 sm:px-5 sm:py-1 first:sm:pl-0 last:sm:pr-0"
            key={label}
          >
            <span className="grid size-9 place-items-center border border-secondary/60 bg-accent text-primary">
              <Icon aria-hidden="true" className="size-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs text-muted-foreground">{label}</span>
              <span className="mt-0.5 block truncate text-sm font-semibold text-foreground">
                {value}
              </span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionIntro({
  eyebrow,
  title,
  text,
  light = false,
}: {
  eyebrow: string;
  title: string;
  text: string;
  light?: boolean;
}) {
  return (
    <div className={`mb-9 max-w-2xl ${light ? "text-primary-foreground" : ""}`}>
      <p className={`section-kicker ${light ? "text-secondary" : ""}`}>{eyebrow}</p>
      <h2 className={`section-heading mt-3 ${light ? "text-primary-foreground" : ""}`}>{title}</h2>
      <p
        className={`mt-4 max-w-xl text-sm leading-relaxed sm:text-base ${light ? "text-primary-foreground/80" : "text-muted-foreground"}`}
      >
        {text}
      </p>
    </div>
  );
}

function ServicesSection() {
  return (
    <section className="bg-muted py-16 sm:py-20" id="services">
      <div className="site-container">
        <SectionIntro
          eyebrow="Our Construction"
          title="Our Construction"
          text="Building Excellence Through Quality, Trust & Innovation."
        />
        <ServiceCardGrid />
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section className="bg-muted py-16 sm:py-20" id="projects">
      <div className="site-container">
        <SectionIntro
          eyebrow="Client-provided photo gallery"
          title="Construction work, captured as it happens."
          text="These photographs were supplied by the client. Project locations and completion status are not confirmed, and no completed-project claim is made."
        />
        <div className="mb-6">
          <Button aria-pressed="true" size="sm" variant="default">
            ALL WORK
          </Button>
        </div>
        <Suspense fallback={null}>
          <ProjectPhotoGallery photos={CONSTRUCTION_PHOTOS} />
        </Suspense>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="bg-background py-16 sm:py-20" id="process">
      <div className="site-container">
        <SectionIntro
          eyebrow="Our process"
          title="A clear path, one step at a time."
          text="A six-step outline to help you understand how a project conversation can move from request to handover."
        />
        <ol className="grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-6">
          {PROCESS_STEPS.map((step, index) => (
            <li
              className="relative grid min-h-32 grid-cols-[3rem_minmax(0,1fr)] items-start gap-3 border-l border-border pb-6 pl-4 sm:border-l-0 sm:border-t sm:pt-5 lg:grid-cols-1 lg:border-t"
              key={step}
            >
              <span className="grid size-10 place-items-center border border-secondary bg-accent font-display text-xl font-semibold text-primary lg:-mt-10">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 pt-1 lg:pt-5">
                <p className="text-xs font-semibold text-brand-gold">STEP {index + 1}</p>
                <h3 className="mt-1 max-w-40 text-base font-semibold leading-snug text-foreground">
                  {step}
                </h3>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-5 border-t border-border pt-6">
          <Button asChild>
            <a href="#quote">
              Start with a free consultation <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function WhyChooseSection() {
  const reasons = [
    {
      title: "One conversation, many services",
      text: "Discuss home, commercial, turnkey, excavation, concrete, layout development, and renovation needs in one place.",
      icon: Layers,
    },
    {
      title: "Your details shape the discussion",
      text: "Location, plot size, building type, floors, and budget help frame your first project conversation.",
      icon: Ruler,
    },
    {
      title: "A process you can follow",
      text: "See the six steps from raising a request through final handover before you begin.",
      icon: Check,
    },
    {
      title: "Across Karnataka",
      text: "Share your project location so the team can respond with relevant next steps.",
      icon: MapPin,
    },
  ];

  return (
    <section className="bg-background py-16 sm:py-20" id="why-samrudhi">
      <div className="site-container">
        <SectionIntro
          eyebrow="Why Samrudhi Constructions"
          title="Start with clear information and a real conversation."
          text="The right first step is understanding what you want to build and what the work will include."
        />
        <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, text, title }, index) => (
            <article className="border-t border-border py-5" key={title}>
              <div className="flex items-center justify-between gap-3">
                <span className="grid size-10 shrink-0 place-items-center bg-primary text-primary-foreground">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span className="font-display text-2xl font-semibold text-brand-gold">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ConsultationSection() {
  return (
    <section className="bg-primary py-14 sm:py-16" id="consultation">
      <div className="site-container grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
        <div className="min-w-0">
          <p className="section-kicker text-secondary">Free consultation</p>
          <h2 className="display-font mt-2 text-3xl font-semibold leading-tight text-primary-foreground sm:text-4xl">
            Let’s talk about what you want to build.
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-primary-foreground/80">
            Share your project details or connect directly with {COMPANY.contactName}.
          </p>
        </div>
        <Button
          asChild
          className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 sm:w-auto"
          size="lg"
        >
          <a href="#quote">
            Book free consultation <ArrowRight aria-hidden="true" />
          </a>
        </Button>
      </div>
    </section>
  );
}

function InstagramFollowSection() {
  return (
    <section
      aria-labelledby="instagram-follow-heading"
      className="bg-accent py-12 sm:py-16"
      id="instagram"
    >
      <div className="site-container flex flex-col items-center justify-between gap-6 border-y border-secondary/40 py-7 text-center sm:flex-row sm:text-left">
        <div>
          <p className="section-kicker">Connect with Samrudhi</p>
          <h2 className="section-heading mt-2" id="instagram-follow-heading">
            Follow Us on Instagram
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Follow the official account {COMPANY.instagramHandle} for Samrudhi Constructions
            updates.
          </p>
        </div>
        <Button
          asChild
          className="shrink-0 bg-primary text-primary-foreground transition-transform hover:-translate-y-0.5 hover:bg-primary/90"
          size="lg"
        >
          <a
            aria-label="Follow Samrudhi Constructions on Instagram"
            href={COMPANY.instagramUrl}
            rel="noreferrer"
            target="_blank"
          >
            <Instagram aria-hidden="true" className="size-5 text-secondary" />
            Follow Us on Instagram
            <ArrowRight aria-hidden="true" />
          </a>
        </Button>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="bg-muted py-16 sm:py-20" id="faqs">
      <div className="site-container grid gap-8 lg:grid-cols-[minmax(14rem,0.75fr)_minmax(0,1.25fr)]">
        <SectionIntro
          eyebrow="Frequently asked questions"
          title="A few useful answers before you begin."
          text="For project-specific information, share your details and speak with the Samrudhi team."
        />
        <Accordion className="border-t border-border" collapsible type="single">
          {FAQS.map(({ answer, question }, index) => (
            <AccordionItem className="border-b-border" key={question} value={`faq-${index}`}>
              <AccordionTrigger className="gap-4 py-5 text-left text-sm font-semibold text-foreground hover:no-underline sm:text-base">
                <span className="min-w-0">{question}</span>
              </AccordionTrigger>
              <AccordionContent className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function SamrudhiHomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Highlights />
        <ServicesSection />
        <ProjectsSection />
        <ProcessSection />
        <Suspense fallback={null}>
          <WorkInMotionSection />
        </Suspense>
        <Suspense fallback={null}>
          <VideoShowcaseSection />
        </Suspense>
        <Suspense fallback={null}>
          <ProjectCategoryGalleries />
        </Suspense>
        <InstagramFollowSection />
        <WhyChooseSection />
        <ConsultationSection />
        <FaqSection />
      </main>
      <SiteFooter />
      <ContactShortcuts />
    </>
  );
}
