import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Clock, Award, Users, CheckCircle, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { BreadcrumbSchema } from "@/components/layout/Schema";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "About Us | Calgary's Trusted Line Painting Contractor",
  description:
    "Learn about our team, our process, and why Calgary property managers trust us for their parking lot striping needs. Fully insured, WCB covered.",
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "About", url: `${siteConfig.url}/about` },
        ]}
      />

      {/* Hero */}
      <section className="bg-neutral-900 py-20 lg:py-28">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              About {siteConfig.businessName}
            </h1>
            <p className="text-xl text-white/70">
              Calgary&apos;s trusted partner for professional parking lot line painting 
              and pavement marking services.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-neutral-600">
                <p>
                  {siteConfig.businessName} was founded with a simple mission: provide 
                  Calgary businesses with professional-grade parking lot striping at fair 
                  prices, with the reliability and communication they deserve.
                </p>
                <p>
                  With over a decade of experience in the pavement marking industry, we&apos;ve 
                  seen what works and what doesn&apos;t. We&apos;ve invested in commercial-grade 
                  equipment that delivers consistent, crisp lines every time. We use 
                  quality materials formulated for Alberta&apos;s climate.
                </p>
                <p>
                  But equipment and materials are only part of the equation. What sets us 
                  apart is our commitment to communication and reliability. We show up 
                  when we say we will, we deliver what we promise, and we stand behind 
                  our work.
                </p>
              </div>
            </div>
            <div className="bg-neutral-100 rounded-2xl aspect-[4/3] flex items-center justify-center">
              <p className="text-neutral-500 text-sm">[Team or equipment photo placeholder]</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-12 text-center">
            Why Property Managers Trust Us
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: "Fully Insured",
                desc: "Comprehensive liability coverage and WCB for complete peace of mind.",
              },
              {
                icon: Clock,
                title: "Reliable Scheduling",
                desc: "We show up when promised. Evening and weekend work available.",
              },
              {
                icon: Award,
                title: "Quality Results",
                desc: "Commercial equipment and premium materials for lines that last.",
              },
              {
                icon: Users,
                title: "Clear Communication",
                desc: "Regular updates, detailed quotes, and responsive service.",
              },
            ].map((value) => (
              <div key={value.title} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary-50 rounded-2xl flex items-center justify-center">
                  <value.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="font-heading font-bold text-neutral-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-neutral-600 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment & Materials */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-heading font-bold text-neutral-900 mb-6">
                Professional Equipment
              </h2>
              <p className="text-neutral-600 mb-6">
                We invest in commercial-grade striping machines that deliver consistent 
                results on every job. Our equipment includes:
              </p>
              <ul className="space-y-3">
                {[
                  "Airless spray stripers for clean, precise lines",
                  "Adjustable line width (4\" and 6\" standard)",
                  "Layout tools for accurate stall spacing",
                  "Stencil library for arrows, symbols, and text",
                  "Proper lighting for night work",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                    <span className="text-neutral-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-heading font-bold text-neutral-900 mb-6">
                Quality Materials
              </h2>
              <p className="text-neutral-600 mb-6">
                The paint you use matters. We source premium traffic paint designed 
                for commercial applications and Calgary&apos;s climate:
              </p>
              <ul className="space-y-3">
                {[
                  "Fast-dry formulas minimize traffic downtime",
                  "High-visibility pigments for maximum contrast",
                  "Durability rated for 2-4 years typical",
                  "Cold-weather application when conditions allow",
                  "Curb and floor paints for specialized applications",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                    <span className="text-neutral-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Safety & Insurance */}
      <section className="section-padding bg-neutral-900">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <Shield className="w-16 h-16 text-primary-400 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              Safety & Insurance
            </h2>
            <p className="text-lg text-white/70 mb-8">
              Your protection is our priority. We carry comprehensive liability insurance 
              and are fully WCB covered. We follow all safety protocols including proper 
              traffic control and PPE. Certificate of Insurance available upon request.
            </p>
            <Link href="/contact" className="btn-primary">
              Request Insurance Certificate
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-6">
              Serving the Calgary Region
            </h2>
            <p className="text-lg text-neutral-600 mb-8">
              We provide line painting services throughout Calgary and surrounding 
              communities including Airdrie, Okotoks, Cochrane, and Chestermere. 
              From downtown parkades to industrial parks, we&apos;ve got you covered.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {siteConfig.serviceAreas.map((area) => (
                <Link
                  key={area}
                  href={`/${area.toLowerCase()}`}
                  className="px-4 py-2 bg-neutral-100 hover:bg-primary-50 rounded-lg text-neutral-700 hover:text-primary-600 transition-colors"
                >
                  {area}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to Work Together?"
        subtitle="Get a free quote for your next line painting project."
      />
    </>
  );
}
