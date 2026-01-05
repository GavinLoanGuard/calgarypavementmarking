import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import { industries, siteConfig } from "@/lib/config";
import { BreadcrumbSchema } from "@/components/layout/Schema";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Industries We Serve | Line Painting for Commercial Properties",
  description:
    "Professional parking lot striping for property managers, retail centers, condos, industrial facilities, and contractors in Calgary.",
  alternates: {
    canonical: `${siteConfig.url}/industries`,
  },
};

export default function IndustriesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Industries", url: `${siteConfig.url}/industries` },
        ]}
      />

      {/* Hero */}
      <section className="bg-neutral-900 py-20 lg:py-28">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Industries We Serve
            </h1>
            <p className="text-xl text-white/70">
              Tailored line painting solutions for every commercial property type. 
              We understand the unique needs of each industry.
            </p>
          </div>
        </div>
      </section>

      {/* Industries Detail */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="space-y-20">
            {industries.map((industry, index) => (
              <div
                key={industry.id}
                id={industry.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-4">
                    {industry.name}
                  </h2>
                  <p className="text-lg text-neutral-600 mb-6">
                    {industry.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {industry.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                        <span className="text-neutral-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="btn-primary">
                    Get a Quote
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div
                  className={`bg-neutral-100 rounded-2xl aspect-video flex items-center justify-center ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <p className="text-neutral-500 text-sm">
                    [{industry.name} photo placeholder]
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Multi-property Program */}
      <section className="section-padding bg-neutral-900">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              Multi-Property Maintenance Programs
            </h2>
            <p className="text-lg text-white/70 mb-8">
              Managing multiple properties? We offer maintenance programs with 
              scheduled restriping, priority scheduling, and volume pricing. 
              Keep all your lots looking professional year-round.
            </p>
            <Link href="/contact" className="btn-primary">
              Discuss a Program
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection variant="light" />
    </>
  );
}
