import {
  ArrowRight,
  Building2,
  House,
  Layers,
  Map,
  MessageCircle,
  Paintbrush,
  Phone,
  Truck,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { COMPANY, SERVICE_CATALOG, type ServiceSlug } from "@/lib/samrudhi-content";
import { SERVICE_VISUALS } from "@/lib/construction-visuals";

const serviceIcons: Record<ServiceSlug, LucideIcon> = {
  "residential-house-construction": House,
  "commercial-building-construction": Building2,
  "apartment-construction": Building2,
  "turnkey-construction": Layers,
  "jcb-excavation": Truck,
  "ready-mix-concrete": Truck,
  "layout-development": Map,
  "renovation-remodeling": Paintbrush,
};

function serviceWhatsAppUrl(title: string) {
  return `${COMPANY.whatsappUrl}?text=${encodeURIComponent(`Hello Samrudhi Constructions, I would like to enquire about ${title}.`)}`;
}

export function ServiceCardGrid() {
  return (
    <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
      {SERVICE_CATALOG.map((service, index) => {
        const visual = SERVICE_VISUALS[service.slug];
        const Icon = serviceIcons[service.slug];

        return (
          <article className="service-card group min-w-0" key={service.slug}>
            <div className="service-image">
              <img alt={visual.alt} decoding="async" loading="lazy" src={visual.src} />
              {visual.kind === "illustrative" ? (
                <span className="illustrative-image-label">Illustrative image</span>
              ) : null}
            </div>
            <div className="relative -mt-5 ml-auto grid size-10 place-items-center border border-secondary/60 bg-background text-primary">
              <Icon aria-hidden="true" className="size-5" />
            </div>
            <div className="mt-1 border-b border-border pb-5">
              <p className="text-xs font-semibold text-brand-gold">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-lg font-semibold leading-snug text-foreground">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <Button asChild className="mt-4 w-full" size="sm" variant="outline">
                <a
                  aria-label={`Explore more about ${service.title}`}
                  href={`/services/${service.slug}`}
                >
                  Explore More{" "}
                  <ArrowRight
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </Button>
              <Button asChild className="mt-2 w-full" size="sm" variant="outline">
                <a href={serviceWhatsAppUrl(service.title)} rel="noreferrer" target="_blank">
                  <MessageCircle aria-hidden="true" /> WhatsApp Enquiry
                </a>
              </Button>
              <Button asChild className="mt-2 w-full" size="sm" variant="outline">
                <a href={`tel:${COMPANY.phoneInternational}`}>
                  <Phone aria-hidden="true" /> Call Samrudhi
                </a>
              </Button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
