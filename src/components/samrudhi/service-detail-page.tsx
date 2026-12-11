import { ArrowRight, MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ContactShortcuts, SiteFooter, SiteHeader } from "@/components/samrudhi/site-shell";
import { COMPANY, SERVICE_CATALOG, type ServiceSlug } from "@/lib/samrudhi-content";
import { SERVICE_VISUALS } from "@/lib/construction-visuals";

export function ServiceDetailPage({ slug }: { slug: ServiceSlug }) {
  const service = SERVICE_CATALOG.find((item) => item.slug === slug);
  if (!service) return null;

  const visual = SERVICE_VISUALS[service.slug];
  const whatsappHref = `${COMPANY.whatsappUrl}?text=${encodeURIComponent(`Hello Samrudhi Constructions, I would like to enquire about ${service.title}.`)}`;

  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative isolate flex min-h-[30rem] items-end overflow-hidden bg-primary sm:min-h-[38rem]">
          <img
            alt={visual.alt}
            className="absolute inset-0 size-full object-cover"
            decoding="async"
            fetchPriority="high"
            src={visual.src}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-primary/65" />
          {visual.kind === "illustrative" ? (
            <span className="illustrative-image-label service-detail-illustrative-label">
              Illustrative image
            </span>
          ) : null}
          <div className="site-container relative z-10 pb-12 pt-28 text-primary-foreground sm:pb-16">
            <p className="section-kicker text-secondary">
              Samrudhi Constructions · {COMPANY.coverage}
            </p>
            <h1 className="display-font mt-3 max-w-4xl text-4xl font-semibold leading-tight sm:text-6xl">
              {service.title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
              {service.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                asChild
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                size="lg"
              >
                <a href="/#quote">
                  Get a quotation <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                className="border-primary-foreground/60 bg-primary/30 text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground"
                size="lg"
                variant="outline"
              >
                <a href={whatsappHref} rel="noreferrer" target="_blank">
                  <MessageCircle aria-hidden="true" /> WhatsApp Enquiry
                </a>
              </Button>
              <Button
                asChild
                className="border-primary-foreground/60 bg-primary/30 text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground"
                size="lg"
                variant="outline"
              >
                <a href={`tel:${COMPANY.phoneInternational}`}>
                  <Phone aria-hidden="true" /> Call Samrudhi
                </a>
              </Button>
            </div>
          </div>
        </section>
        <section className="bg-background py-14 sm:py-18">
          <div className="site-container grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
            <div>
              <p className="section-kicker">Start with your brief</p>
              <h2 className="section-heading mt-3">A clear project conversation comes first.</h2>
            </div>
            <div className="border-t border-border pt-5">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Share your location, plot size, construction type, floor count, and priorities. The
                Samrudhi team can discuss the scope and next steps with you directly.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Rates, materials, project timelines, and inclusions are confirmed by the company for
                each enquiry; no unconfirmed prices or specifications are presented here.
              </p>
              <Button asChild className="mt-6">
                <a href="/#quote">
                  Share project details <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <ContactShortcuts />
    </>
  );
}
