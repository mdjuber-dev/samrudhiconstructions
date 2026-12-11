import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ContactShortcuts, SiteFooter, SiteHeader } from "@/components/samrudhi/site-shell";
import { ServiceCardGrid } from "@/components/samrudhi/service-cards";
import { COMPANY } from "@/lib/samrudhi-content";

export function SamrudhiServicesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-primary py-14 text-primary-foreground sm:py-20">
          <div className="site-container">
            <p className="section-kicker text-secondary">Samrudhi Constructions · {COMPANY.coverage}</p>
            <h1 className="display-font mt-3 max-w-4xl text-4xl font-semibold leading-tight sm:text-6xl">Construction and layout services</h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
              Explore residential, commercial, turnkey, and layout development services. Share your brief with the Samrudhi team to discuss scope and next steps.
            </p>
          </div>
        </section>
        <section className="bg-muted py-14 sm:py-20" id="services">
          <div className="site-container">
            <div className="mb-9 max-w-2xl">
              <p className="section-kicker">Our services</p>
              <h2 className="section-heading mt-3">Find a starting point for your project.</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Services are discussed around your location and requirements. Rates, detailed scopes, and project examples are shared only after company confirmation.
              </p>
            </div>
            <ServiceCardGrid />
          </div>
        </section>
        <section className="bg-accent py-12 sm:py-16" id="services-contact">
          <div className="site-container grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <div>
              <p className="section-kicker">Talk with our team</p>
              <h2 className="display-font mt-2 text-3xl font-semibold leading-tight text-primary sm:text-4xl">Start with a clear project conversation.</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">Call {COMPANY.contactName} or share a layout development enquiry online through WhatsApp.</p>
            </div>
            <Button asChild size="lg">
              <a href="/services/layout-development">Explore Layout Development <ArrowRight aria-hidden="true" /></a>
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
      <ContactShortcuts />
    </>
  );
}