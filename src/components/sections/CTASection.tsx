import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/config";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  variant?: "primary" | "light";
}

export default function CTASection({ 
  title = "Ready to Refresh Your Parking Lot?",
  subtitle = "Get a free, no-obligation quote within 24 hours. Photos work great for most projects.",
  variant = "primary"
}: CTASectionProps) {
  const isPrimary = variant === "primary";

  return (
    <section className={`py-16 md:py-24 ${isPrimary ? "bg-primary-500" : "bg-neutral-100"}`}>
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4 ${isPrimary ? "text-white" : "text-neutral-900"}`}>
            {title}
          </h2>
          <p className={`text-lg md:text-xl mb-10 ${isPrimary ? "text-white/80" : "text-neutral-600"}`}>
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className={`inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold rounded-lg transition-all duration-200 ${
                isPrimary 
                  ? "bg-white text-primary-600 hover:bg-neutral-100 shadow-lg shadow-black/10" 
                  : "bg-primary-500 text-white hover:bg-primary-600 shadow-lg shadow-primary-500/25"
              }`}
            >
              Get a Free Quote
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href={`tel:${siteConfig.phoneClean}`}
              className={`inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold rounded-lg border-2 transition-all duration-200 ${
                isPrimary 
                  ? "border-white/30 text-white hover:bg-white/10" 
                  : "border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white"
              }`}
              data-gtm-event="click-to-call"
              data-gtm-location="cta-section"
            >
              <Phone className="w-5 h-5" />
              Call {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
