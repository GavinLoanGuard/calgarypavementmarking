import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, CheckCircle, ArrowRight, Phone } from "lucide-react";
import { siteConfig, services } from "@/lib/config";
import { BreadcrumbSchema, FAQSchema } from "@/components/layout/Schema";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Parking Lot Line Painting Airdrie | Professional Striping Services",
  description:
    "Professional parking lot line painting in Airdrie, Alberta. Serving retail centers, commercial properties, and industrial sites. Fast quotes, quality work.",
  alternates: {
    canonical: `${siteConfig.url}/airdrie`,
  },
  openGraph: {
    title: "Parking Lot Line Painting Airdrie",
    description:
      "Professional parking lot striping services for Airdrie commercial properties. Fast quotes, night/weekend work available.",
  },
};

const airdrieAreas = [
  "Downtown Airdrie",
  "Sierra Springs",
  "Coopers Crossing",
  "Yankee Valley",
  "Bayside",
  "Reunion",
  "Kingsgate",
  "Airdrie Business Park",
];

const airdrieFaqs = [
  {
    question: "Do you service Airdrie regularly?",
    answer:
      "Yes! Airdrie is one of our primary service areas. As Calgary's closest neighbor with rapid growth, we have many clients in Airdrie and schedule regular trips to the area. There's no additional travel charge for Airdrie properties.",
  },
  {
    question: "How fast can you complete a project in Airdrie?",
    answer:
      "We can typically schedule Airdrie projects within 1-2 weeks during peak season. For urgent needs, we may be able to accommodate faster timelines. Most Airdrie lots can be completed in a single day or night.",
  },
  {
    question: "Do you work with Airdrie's new developments?",
    answer:
      "Absolutely! We work with contractors and property developers on new construction projects throughout Airdrie. We can coordinate with paving schedules and provide initial striping for new lots.",
  },
];

export default function AirdriePage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Airdrie", url: `${siteConfig.url}/airdrie` },
        ]}
      />
      <FAQSchema customFaqs={airdrieFaqs} />

      {/* Hero */}
      <section className="bg-neutral-900 py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-primary-400 mb-6">
              <MapPin className="w-5 h-5" />
              <span className="font-medium">Serving Airdrie, Alberta</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Parking Lot Line Painting in Airdrie
            </h1>
            <p className="text-xl text-white/70 mb-8">
              Professional striping services for Airdrie&apos;s growing commercial sector. 
              From established retail centers to new developments, we deliver quality 
              line painting that lasts.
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

      {/* About Airdrie Service */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-6">
                Airdrie&apos;s Line Painting Experts
              </h2>
              <div className="space-y-4 text-neutral-600">
                <p>
                  Airdrie is one of Alberta&apos;s fastest-growing cities, and with that 
                  growth comes an ever-increasing need for professional parking lot 
                  maintenance. {siteConfig.businessName} has been serving Airdrie&apos;s 
                  commercial properties since the early days of the city&apos;s boom.
                </p>
                <p>
                  With a population now exceeding 75,000, Airdrie has developed a 
                  robust commercial sector along Main Street, Veterans Boulevard, and 
                  the growing business parks. We&apos;ve worked with retailers, restaurants, 
                  medical offices, and industrial facilities throughout the community.
                </p>
                <p>
                  As a nearby neighbor to Calgary, we can service Airdrie properties 
                  quickly and efficiently, with no premium for travel. Many of our 
                  Calgary clients have expanded to Airdrie, and we&apos;ve grown with them.
                </p>
              </div>
            </div>
            <div className="bg-neutral-100 rounded-2xl aspect-[4/3] flex items-center justify-center">
              <p className="text-neutral-500 text-sm">[Airdrie project photo placeholder]</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-12 text-center">
            Services Available in Airdrie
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

      {/* Airdrie Areas */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-6 text-center">
            Serving All Airdrie Neighbourhoods
          </h2>
          <p className="text-center text-neutral-600 mb-12 max-w-2xl mx-auto">
            From established commercial areas to new developments, we service 
            properties throughout Airdrie.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {airdrieAreas.map((area) => (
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

      {/* FAQ */}
      <FAQSection
        title="Airdrie Line Painting FAQ"
        subtitle="Common questions about our Airdrie services"
        faqs={airdrieFaqs}
      />

      {/* Other Locations */}
      <section className="py-12 bg-white border-t border-neutral-100">
        <div className="container-custom">
          <p className="text-center text-neutral-600 mb-6">
            We also serve these nearby communities:
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {["Calgary", "Okotoks", "Cochrane", "Chestermere"].map((city) => (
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
        title="Ready for Professional Line Painting in Airdrie?"
        subtitle="Get a free quote for your Airdrie property today."
      />
    </>
  );
}
