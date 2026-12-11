import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Ruler } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

const MOBILE_BREAKPOINT = "(max-width: 767px)";

export function MobileQuotationPopup({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openPopup = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closePopup = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const mobileQuery = window.matchMedia(MOBILE_BREAKPOINT);

    function handleQuotationLinkClick(event: MouseEvent) {
      if (!mobileQuery.matches || !(event.target instanceof Element)) return;
      const link = event.target.closest('a[href="#quote"], a[href="/#quote"]');
      if (!link) return;

      event.preventDefault();
      openPopup();
    }

    document.addEventListener("click", handleQuotationLinkClick);

    return () => {
      document.removeEventListener("click", handleQuotationLinkClick);
    };
  }, [openPopup]);

  return (
    <>
      <Button
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className="mobile-quote-fab"
        onClick={openPopup}
        type="button"
      >
        <Ruler aria-hidden="true" />
        Get Free Quote
      </Button>
      <Dialog
        onOpenChange={(open) => {
          if (open) openPopup();
          else closePopup();
        }}
        open={isOpen}
      >
        <DialogContent className="mobile-quote-dialog w-[calc(100vw-1rem)] max-w-lg border border-secondary/50 bg-card p-0 text-primary shadow-elegant">
          <DialogTitle className="sr-only">Get an Instant Quotation</DialogTitle>
          <DialogDescription className="sr-only">
            Tell us about your dream project.
          </DialogDescription>
          {children}
        </DialogContent>
      </Dialog>
    </>
  );
}
