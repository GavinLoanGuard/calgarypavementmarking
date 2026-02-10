import Hero from "@/components/sections/Hero";
import TrustSection, { TestimonialPlaceholder } from "@/components/sections/TrustSection";
import ServicesGrid from "@/components/sections/ServicesGrid";
import ProcessSection from "@/components/sections/ProcessSection";
import PriceEstimator from "@/components/sections/PriceEstimator";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";
import { FAQSchema } from "@/components/layout/Schema";
import { siteConfig } from "@/lib/config";
import Link from "next/link";
import { ArrowRight, MapPin, Building2, Truck, HardHat, Store } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <FAQSchema />
      
      {/* Hero Section */}
      <Hero
        title="Parking Lot Line Painting"
        subtitle="Parking lot striping, warehouse floor marking, and fire lane painting for commercial properties across Calgary. Quotes in 24 hours."
        location="Calgary"
      />

      {/* Trust Signals */}
      <TrustSection />

      {/* Services Grid */}
      <ServicesGrid limit={3} />

      {/* CTA Banner with Pricing Link */}
      <section className="py-16 md:py-24 bg-primary-500">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4 text-white">
              Need a Quick Quote?
            </h2>
            <p className="text-lg md:text-xl mb-6 text-white/80">
              Send us photos of your lot and we&apos;ll have a detailed quote to you within 24 hours.
            </p>
            <Link href="/pricing" className="text-white/90 underline text-sm mb-8 block hover:text-white">
              See pricing guide →
            </Link>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold rounded-lg transition-all duration-200 bg-white text-primary-600 hover:bg-neutral-100 shadow-lg shadow-black/10"
              >
                Get a Free Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-neutral-900 mb-4">
              Industries We Serve
            </h2>
            <p className="text-lg text-neutral-600">
              From retail centers to industrial facilities, we deliver professional 
              striping solutions for every commercial property type.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Building2, name: "Property Managers", desc: "Multi-property maintenance programs", href: "/industries#property-managers" },
              { icon: Store, name: "Retail & Shopping Centers", desc: "After-hours work, minimal disruption", href: "/industries#retail" },
              { icon: Building2, name: "Condos & HOAs", desc: "Board-friendly proposals", href: "/industries#condos-hoas" },
              { icon: Truck, name: "Industrial & Warehouses", desc: "OSHA-compliant floor marking", href: "/industries#industrial" },
              { icon: HardHat, name: "Contractors", desc: "Reliable striping subcontractor", href: "/industries#contractors" },
              { icon: MapPin, name: "All Commercial", desc: "Custom solutions for any property", href: "/contact" },
            ].map((industry) => (
              <Link
                key={industry.name}
                href={industry.href}
                className="group p-6 bg-neutral-50 rounded-xl hover:bg-primary-50 transition-all duration-300"
              >
                <industry.icon className="w-10 h-10 text-primary-500 mb-4" />
                <h3 className="text-lg font-heading font-bold text-neutral-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {industry.name}
                </h3>
                <p className="text-neutral-600 text-sm">{industry.desc}</p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/industries" className="btn-outline">
              Learn More About Industries
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <ProcessSection />

      {/* Price Estimator */}
      <PriceEstimator />

      {/* Testimonials Placeholder */}
      <TestimonialPlaceholder />

      {/* Service Areas */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-4">
              Serving Calgary & Surrounding Areas
            </h2>
            <p className="text-lg text-neutral-600">
              We provide professional line painting services throughout the Calgary 
              metropolitan area and nearby communities.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {siteConfig.serviceAreas.map((area) => (
              <Link
                key={area}
                href={`/${area.toLowerCase()}`}
                className="group text-center p-6 bg-neutral-50 rounded-xl hover:bg-primary-50 transition-colors"
              >
                <MapPin className="w-6 h-6 text-primary-500 mx-auto mb-2" />
                <span className="font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors">
                  {area}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection limit={5} />

      {/* Final CTA */}
      <CTASection 
        title="Ready to Get Started?"
        subtitle="Join the hundreds of Calgary property managers who trust us for their line painting needs."
        variant="light"
      />
    </>
  );
}
