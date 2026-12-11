import { ArrowRight, MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ContactShortcuts, SiteFooter, SiteHeader } from "@/components/samrudhi/site-shell";
import { COMPANY, SERVICE_CATALOG } from "@/lib/samrudhi-content";
import type { LocationPageData } from "@/lib/location-pages";

export function LocationPage({ page }: { page: LocationPageData }) {
  return (
    <>
      <SiteHeader />
      <main>
        <nav aria-label="Breadcrumb" className="border-b border-border bg-background">
          <ol className="site-container flex flex-wrap items-center gap-2 py-3 text-xs text-muted-foreground">
            <li>
              <a className="site-link" href="/">
                Home
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <a className="site-link" href="/services">
                Services
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-foreground">
              {page.h1}
            </li>
          </ol>
        </nav>
        <section className="bg-primary py-14 text-primary-foreground sm:py-20">
          <div className="site-container max-w-4xl">
            <p className="section-kicker text-secondary">
              Samrudhi Constructions · {COMPANY.coverage}
            </p>
            <h1 className="display-font mt-3 text-4xl font-semibold leading-tight sm:text-6xl">
              {page.h1}
            </h1>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
              {page.intro}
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
                className="border-primary-foreground/60 bg-primary/30 text-primary-foreground"
                size="lg"
                variant="outline"
              >
                <a
                  href={`${COMPANY.whatsappUrl}?text=${encodeURIComponent(`Hello Samrudhi Constructions, I would like to enquire about ${page.h1}.`)}`}
                  rel="noreferrer"
                  target="_blank"
                >
                  <MessageCircle aria-hidden="true" /> WhatsApp enquiry
                </a>
              </Button>
            </div>
          </div>
        </section>
        <section className="bg-background py-14 sm:py-20">
          <div className="site-container grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <div>
              {page.sections.map((section) => (
                <section className="mb-9" key={section.title}>
                  <h2 className="display-font text-3xl font-semibold text-primary">
                    {section.title}
                  </h2>
                  {section.paragraphs.map((paragraph) => (
                    <p
                      className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base"
                      key={paragraph}
                    >
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}
              <div className="mt-8 border-t border-border pt-8">
                <h2 className="display-font text-3xl font-semibold text-primary">
                  Frequently asked questions
                </h2>
                {page.faqs.map((faq) => (
                  <article className="mt-5 border-b border-border pb-5" key={faq.question}>
                    <h3 className="text-lg font-semibold text-foreground">{faq.question}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {faq.answer}
                    </p>
                  </article>
                ))}
              </div>
            </div>
            <aside className="h-fit border border-border bg-muted p-5">
              <h2 className="display-font text-xl font-semibold text-primary">Relevant services</h2>
              <ul className="mt-4 grid gap-3">
                {SERVICE_CATALOG.map((service) => (
                  <li key={service.slug}>
                    <a
                      className="site-link text-sm font-semibold text-foreground"
                      href={`/services/${service.slug}`}
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                href={`tel:${COMPANY.phoneInternational}`}
              >
                <Phone aria-hidden="true" className="size-4" /> Call {COMPANY.contactName}
              </a>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter />
      <ContactShortcuts />
    </>
  );
}
