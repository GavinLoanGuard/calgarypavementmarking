import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import ServicesGrid from "@/components/sections/ServicesGrid";
import CTASection from "@/components/sections/CTASection";
import FAQSection from "@/components/sections/FAQSection";
import { BreadcrumbSchema } from "@/components/layout/Schema";

export const metadata: Metadata = {
  title: "Parking Lot Line Painting Services",
  description:
    "Complete parking lot striping and pavement marking services in Calgary. Line painting, restriping, fire lanes, stencils, and warehouse floor marking.",
  alternates: {
    canonical: `${siteConfig.url}/services`,
  },
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Services", url: `${siteConfig.url}/services` },
        ]}
      />

      {/* Hero */}
      <section className="bg-neutral-900 py-20 lg:py-28">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Our Line Painting Services
            </h1>
            <p className="text-xl text-white/70">
              From basic restriping to complex warehouse floor layouts, we deliver 
              professional pavement marking solutions for every commercial need.
            </p>
          </div>
        </div>
      </section>

      {/* All Services */}
      <ServicesGrid 
        title="Complete Striping Solutions"
        subtitle="Every service includes quality materials, professional equipment, and our satisfaction guarantee."
        showCTA={false}
      />

      {/* Why Choose Us */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-8 text-center">
              Why Property Managers Choose Us
            </h2>
            <div className="space-y-6">
              {[
                {
                  title: "Fast, Accurate Quotes",
                  desc: "Send us photos and property details, and we'll have a detailed quote to you within 24 hours. No obligation, no pressure.",
                },
                {
                  title: "Flexible Scheduling",
                  desc: "We understand that parking disruption costs you business. That's why we offer evening, night, and weekend work to minimize impact on your tenants and customers.",
                },
                {
                  title: "Professional Equipment",
                  desc: "Our commercial-grade striping machines deliver consistent 4\" or 6\" lines with clean edges. No wavy lines or overspray.",
                },
                {
                  title: "Quality Materials",
                  desc: "We use premium traffic paint formulated for Calgary's climate. Our lines stay visible and durable for 2-4 years depending on traffic.",
                },
                {
                  title: "Complete Documentation",
                  desc: "You'll receive before and after photos of every project, plus a detailed invoice for your records.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-3 flex-shrink-0" />
                  <div>
                    <h3 className="font-heading font-bold text-neutral-900 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-neutral-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection limit={4} />

      {/* CTA */}
      <CTASection />
    </>
  );
}
