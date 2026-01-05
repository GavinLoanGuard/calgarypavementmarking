import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, CheckCircle, ArrowRight, Phone } from "lucide-react";
import { siteConfig, services } from "@/lib/config";
import { BreadcrumbSchema, FAQSchema } from "@/components/layout/Schema";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Parking Lot Line Painting Cochrane | Professional Striping Services",
  description:
    "Professional parking lot line painting in Cochrane, Alberta. Serving retail centers, commercial properties, and the growing west Calgary corridor. Fast quotes.",
  alternates: {
    canonical: `${siteConfig.url}/cochrane`,
  },
  openGraph: {
    title: "Parking Lot Line Painting Cochrane",
    description:
      "Professional parking lot striping services for Cochrane commercial properties. Fast quotes, quality workmanship.",
  },
};

const cochraneAreas = [
  "Downtown Cochrane",
  "Sunset Ridge",
  "Heritage Hills",
  "Fireside",
  "Bow Meadows",
  "Riversong",
  "Jumping Pound",
  "Highway 1A Corridor",
];

const cochraneFaqs = [
  {
    question: "Do you service the Cochrane area?",
    answer:
      "Yes! Cochrane is part of our regular service area, located just west of Calgary. We service Cochrane properties frequently and there are no additional travel charges for the area.",
  },
  {
    question: "Can you work around tourist traffic in downtown Cochrane?",
    answer:
      "Absolutely. Downtown Cochrane sees significant tourist traffic, especially on weekends. We can schedule work during off-peak hours, early mornings, or weekdays to minimize disruption to your business.",
  },
  {
    question: "Do you service the new developments west of Cochrane?",
    answer:
      "Yes, we work with developers and property managers in Cochrane's expanding western communities. We can coordinate with new construction timelines for initial striping of newly paved lots.",
  },
];

export default function CochranePage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Cochrane", url: `${siteConfig.url}/cochrane` },
        ]}
      />
      <FAQSchema customFaqs={cochraneFaqs} />

      {/* Hero */}
      <section className="bg-neutral-900 py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-primary-400 mb-6">
              <MapPin className="w-5 h-5" />
              <span className="font-medium">Serving Cochrane, Alberta</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Parking Lot Line Painting in Cochrane
            </h1>
            <p className="text-xl text-white/70 mb-8">
              Professional striping services for Cochrane&apos;s growing commercial 
              community. From the historic downtown to new developments, we deliver 
              quality line painting that enhances your property.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-primary">
                Get a Free Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href={`tel:${siteConfig.phoneClean}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-white/20 text-white font-semibold rounded-lg hover:bg-white/10 transition-all"
              >
                <Phone className="w-5 h-5" />
                {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Cochrane Service */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-6">
                Cochrane&apos;s Line Painting Professionals
              </h2>
              <div className="space-y-4 text-neutral-600">
                <p>
                  Known for its western heritage and stunning Rocky Mountain views, 
                  Cochrane has evolved into one of Alberta&apos;s most desirable communities. 
                  With a population exceeding 35,000 and steady growth, the town&apos;s 
                  commercial sector continues to expand.
                </p>
                <p>
                  {siteConfig.businessName} has been serving Cochrane businesses since 
                  the town&apos;s early growth phase. From the charming downtown shops along 
                  First Street to the modern retail centers along Highway 1A, we understand 
                  the unique character of this community.
                </p>
                <p>
                  Located just 20 minutes west of Calgary along Highway 1A, Cochrane is 
                  an easy addition to our service routes. We often combine Cochrane work 
                  with west Calgary projects for efficient scheduling.
                </p>
              </div>
            </div>
            <div className="bg-neutral-100 rounded-2xl aspect-[4/3] flex items-center justify-center">
              <p className="text-neutral-500 text-sm">[Cochrane project photo placeholder]</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-12 text-center">
            Services Available in Cochrane
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.id}`}
                className="p-6 bg-white rounded-xl border border-neutral-200 hover:border-primary-300 hover:shadow-lg transition-all group"
              >
                <h3 className="font-heading font-bold text-neutral-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {service.name}
                </h3>
                <p className="text-sm text-neutral-600">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cochrane Areas */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-6 text-center">
            Serving All Cochrane Areas
          </h2>
          <p className="text-center text-neutral-600 mb-12 max-w-2xl mx-auto">
            From downtown&apos;s historic core to the newest subdivisions, we service 
            commercial properties throughout Cochrane.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {cochraneAreas.map((area) => (
              <div
                key={area}
                className="flex items-center gap-2 p-3 bg-neutral-50 rounded-lg"
              >
                <CheckCircle className="w-4 h-4 text-primary-500 flex-shrink-0" />
                <span className="text-sm text-neutral-700">{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Considerations */}
      <section className="section-padding bg-neutral-900">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              Understanding Cochrane&apos;s Needs
            </h2>
            <p className="text-lg text-white/70 mb-8">
              Cochrane&apos;s mix of tourism traffic, local shopping, and residential 
              growth creates unique parking demands. We work with property managers 
              to optimize layouts for busy weekends, coordinate around peak tourist 
              seasons, and maintain the welcoming appearance that makes Cochrane special.
            </p>
            <Link href="/contact" className="btn-primary">
              Discuss Your Cochrane Project
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection
        title="Cochrane Line Painting FAQ"
        subtitle="Common questions about our Cochrane services"
        faqs={cochraneFaqs}
      />

      {/* Other Locations */}
      <section className="py-12 bg-white border-t border-neutral-100">
        <div className="container-custom">
          <p className="text-center text-neutral-600 mb-6">
            We also serve these nearby communities:
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {["Calgary", "Airdrie", "Okotoks", "Chestermere"].map((city) => (
              <Link
                key={city}
                href={`/${city.toLowerCase()}`}
                className="px-4 py-2 bg-neutral-100 hover:bg-primary-50 rounded-lg text-neutral-700 hover:text-primary-600 transition-colors"
              >
                {city}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready for Professional Line Painting in Cochrane?"
        subtitle="Get a free quote for your Cochrane property today."
      />
    </>
  );
}
