import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  Compass,
  Layers,
  Map,
  MessageCircle,
  Phone,
  Ruler,
  Shovel,
  Waves,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ContactShortcuts, SiteFooter, SiteHeader } from "@/components/samrudhi/site-shell";
import { COMPANY } from "@/lib/samrudhi-content";
import { LAYOUT_DEVELOPMENT_VISUAL } from "@/lib/construction-visuals";

const layoutScope = [
  {
    title: "Residential layout development",
    description: "Planning for residential plots shaped around your land and project brief.",
    icon: Building2,
  },
  {
    title: "Land planning and site development",
    description: "Discuss land planning and site development requirements with the Samrudhi team.",
    icon: Map,
  },
  {
    title: "Plot planning and demarcation",
    description: "Include plot planning and demarcation in the scope conversation.",
    icon: Ruler,
  },
  {
    title: "Land levelling and excavation",
    description: "Review the land levelling and excavation needs for your site.",
    icon: Shovel,
  },
  {
    title: "Drainage and utility planning",
    description: "Discuss drainage and utility planning as part of the layout brief.",
    icon: Waves,
  },
  {
    title: "Internal infrastructure development",
    description: "Confirm the internal infrastructure scope with Samrudhi before work begins.",
    icon: Layers,
  },
] as const;

const developmentSteps = [
  {
    title: "Share your land brief",
    description: "Tell the team about the project location and your plans.",
  },
  {
    title: "Discuss planning needs",
    description: "Review the layout and site development requirements together.",
  },
  {
    title: "Confirm the scope",
    description: "Agree on the proposed scope and details before proceeding.",
  },
  {
    title: "Plan next steps",
    description: "The project sequence is discussed for your confirmed requirements.",
  },
] as const;

function LayoutEnquiryForm() {
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const location = String(formData.get("location") ?? "").trim();
    const area = String(formData.get("area") ?? "").trim();
    const note = String(formData.get("note") ?? "").trim();
    const message = [
      "Hello Samrudhi Constructions, I would like a free quote for Layout Development.",
      `Name: ${name}`,
      `Contact number: ${phone}`,
      `Project location: ${location}`,
      area ? `Approximate land area: ${area}` : "",
      `Project details: ${note}`,
    ]
      .filter(Boolean)
      .join("\n");

    setWhatsappHref(`${COMPANY.whatsappUrl}?text=${encodeURIComponent(message)}`);
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium text-foreground">
          Name
          <Input autoComplete="name" maxLength={100} name="name" placeholder="Your name" required />
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-foreground">
          Contact number
          <Input
            autoComplete="tel"
            maxLength={20}
            name="phone"
            placeholder="Your phone number"
            required
            type="tel"
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-foreground">
          Project location
          <Input
            autoComplete="address-level2"
            maxLength={120}
            name="location"
            placeholder="Town or district"
            required
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-foreground">
          Approximate land area{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
          <Input maxLength={80} name="area" placeholder="e.g. 2 acres" />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm font-medium text-foreground">
        Project details
        <Textarea
          className="min-h-28"
          maxLength={1200}
          name="note"
          placeholder="Tell us what you are planning"
          required
        />
      </label>
      <Button className="w-full sm:w-fit" size="lg" type="submit">
        Prepare WhatsApp enquiry <ArrowRight aria-hidden="true" />
      </Button>
      {whatsappHref ? (
        <div className="border-l-2 border-secondary pl-4" role="status">
          <p className="text-sm text-muted-foreground">
            Your enquiry is ready. Continue to WhatsApp to send it to {COMPANY.contactName}.
          </p>
          <Button asChild className="mt-3" size="sm">
            <a href={whatsappHref} rel="noreferrer" target="_blank">
              <MessageCircle aria-hidden="true" /> Continue in WhatsApp
            </a>
          </Button>
        </div>
      ) : null}
      <p className="text-xs leading-relaxed text-muted-foreground">
        Your details are sent only when you choose to continue in WhatsApp. Project scope and
        pricing are confirmed directly with Samrudhi.
      </p>
    </form>
  );
}

export function LayoutDevelopmentPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative isolate flex min-h-[38rem] items-center overflow-hidden bg-primary sm:min-h-[42rem]">
          <img
            alt={LAYOUT_DEVELOPMENT_VISUAL.alt}
            className="absolute inset-0 size-full object-cover"
            decoding="async"
            fetchPriority="high"
            src={LAYOUT_DEVELOPMENT_VISUAL.src}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-primary/70" />
          <span className="illustrative-image-label service-hero-illustrative-label">
            Illustrative image
          </span>
          <div className="site-container relative z-10 py-16 text-primary-foreground sm:py-24">
            <div className="max-w-3xl">
              <p className="section-kicker text-secondary">
                Layout Development · {COMPANY.coverage}
              </p>
              <h1 className="display-font mt-4 max-w-2xl text-5xl font-semibold leading-[0.98] sm:text-7xl">
                Plan the land. Shape the next chapter.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/90 sm:text-lg">
                Professional land planning and residential layout development services.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  asChild
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                  size="lg"
                >
                  <a href="#enquiry">
                    Get Free Quote <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  asChild
                  className="border-primary-foreground/60 bg-primary/35 text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground"
                  size="lg"
                  variant="outline"
                >
                  <a href="#layout-scope">
                    Explore the service <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  asChild
                  className="border-primary-foreground/60 bg-primary/35 text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground"
                  size="lg"
                  variant="outline"
                >
                  <a href={COMPANY.whatsappUrl} rel="noreferrer" target="_blank">
                    <MessageCircle aria-hidden="true" /> WhatsApp us
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-background py-14 sm:py-20" id="layout-scope">
          <div className="site-container">
            <div className="mb-9 max-w-2xl">
              <p className="section-kicker">A considered site brief</p>
              <h2 className="section-heading mt-3">Layout development, shaped around your land.</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Discuss the requirements for your residential layout with Samrudhi Constructions.
                The final scope is confirmed with the company before any work begins.
              </p>
            </div>
            <div className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
              {layoutScope.map(({ description, icon: Icon, title }, index) => (
                <article className="border-t border-border py-5" key={title}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid size-11 place-items-center border border-secondary/60 bg-accent text-primary">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <span className="font-display text-2xl font-semibold text-brand-gold">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-muted py-14 sm:py-20" id="layout-gallery">
          <div className="site-container grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <p className="section-kicker">Layout project gallery</p>
              <h2 className="section-heading mt-3">Layout photographs are not available yet.</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                No client-provided photographs have been confirmed to show layout development.
                Unrelated site-work images are not presented as layout examples.
              </p>
              <div className="mt-6 flex items-start gap-3 border-l-2 border-secondary pl-4">
                <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Project examples will appear here after the company provides and approves them.
                </p>
              </div>
            </div>
            <figure className="min-w-0">
              <div className="illustrative-visual-frame aspect-[4/3] w-full rounded-md">
                <img
                  alt={LAYOUT_DEVELOPMENT_VISUAL.alt}
                  decoding="async"
                  loading="lazy"
                  src={LAYOUT_DEVELOPMENT_VISUAL.src}
                />
                <span className="illustrative-image-label">Illustrative image</span>
              </div>
              <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
                This is an illustrative visual, not a verified Samrudhi project. Client-provided
                layout photographs are not available yet.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="bg-background py-14 sm:py-20" id="development-process">
          <div className="site-container">
            <div className="mb-9 max-w-2xl">
              <p className="section-kicker">Development process</p>
              <h2 className="section-heading mt-3">A clear conversation before the work.</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Project stages and scope are discussed with Samrudhi and confirmed for each brief.
              </p>
            </div>
            <ol className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
              {developmentSteps.map(({ description, title }, index) => (
                <li
                  className="grid min-h-44 grid-cols-[3rem_minmax(0,1fr)] items-start gap-3 border-l border-border pb-6 pl-4 sm:border-l-0 sm:border-t sm:pt-5 lg:grid-cols-1"
                  key={title}
                >
                  <span className="grid size-10 place-items-center border border-secondary bg-accent font-display text-xl font-semibold text-primary lg:-mt-10">
                    0{index + 1}
                  </span>
                  <div className="min-w-0 pt-1 lg:pt-5">
                    <h3 className="text-base font-semibold leading-snug text-foreground">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-accent py-14 sm:py-20" id="enquiry">
          <div className="site-container grid gap-9 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="max-w-xl">
              <p className="section-kicker">Free layout development quote</p>
              <h2 className="section-heading mt-3">Tell us what you have in mind.</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Share your location and project details. The form prepares a message for WhatsApp;
                your enquiry is sent only after you choose to continue.
              </p>
              <a
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                href={`tel:${COMPANY.phoneInternational}`}
              >
                <Phone aria-hidden="true" className="size-4" /> Call {COMPANY.contactName}:{" "}
                {COMPANY.phone}
              </a>
              <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <Compass aria-hidden="true" className="size-4 text-brand-gold" /> Serving projects{" "}
                {COMPANY.coverage.toLowerCase()}
              </p>
            </div>
            <div className="border border-border bg-background p-5 sm:p-7">
              <LayoutEnquiryForm />
            </div>
          </div>
        </section>

        <section className="bg-primary py-9 text-primary-foreground">
          <div className="site-container flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="section-kicker text-secondary">Samrudhi Constructions</p>
              <p className="mt-1 text-sm text-primary-foreground/80">
                Layout Development enquiries across Karnataka.
              </p>
            </div>
            <Button
              asChild
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
              size="lg"
            >
              <a href={COMPANY.whatsappUrl} rel="noreferrer" target="_blank">
                <MessageCircle aria-hidden="true" /> WhatsApp enquiry
              </a>
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
      <ContactShortcuts />
    </>
  );
}
