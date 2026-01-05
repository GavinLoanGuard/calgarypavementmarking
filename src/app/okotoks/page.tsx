import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, CheckCircle, ArrowRight, Phone } from "lucide-react";
import { siteConfig, services } from "@/lib/config";
import { BreadcrumbSchema, FAQSchema } from "@/components/layout/Schema";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Parking Lot Line Painting Okotoks | Professional Striping Services",
  description:
    "Professional parking lot line painting in Okotoks, Alberta. Serving retail plazas, commercial properties, and the surrounding Foothills region. Fast quotes.",
  alternates: {
    canonical: `${siteConfig.url}/okotoks`,
  },
  openGraph: {
    title: "Parking Lot Line Painting Okotoks",
    description:
      "Professional parking lot striping services for Okotoks commercial properties. Fast quotes, quality workmanship.",
  },
};

const okotoksAreas = [
  "Downtown Okotoks",
  "Cimarron",
  "D'Arcy",
  "Crystal Ridge",
  "Drake Landing",
  "Westmount",
  "Sheep River Area",
  "Highway 2A Corridor",
];

const okotoksFaqs = [
  {
    question: "Do you travel to Okotoks for line painting?",
    answer:
      "Yes! Okotoks is within our regular service area, located just 20 minutes south of Calgary. We service Okotoks properties regularly with no additional travel charges.",
  },
  {
    question: "Can you service properties along Highway 2A?",
    answer:
      "Absolutely. The Highway 2A commercial corridor through Okotoks includes many retail and commercial properties we service. We coordinate scheduling to work safely around business traffic.",
  },
  {
    question: "Do you work with Okotoks condo associations?",
    answer:
      "Yes, we work with several condo and HOA boards in Okotoks. We can provide proposals formatted for board meetings and schedule work to minimize resident disruption.",
  },
];

export default function OkotoksPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Okotoks", url: `${siteConfig.url}/okotoks` },
        ]}
      />
      <FAQSchema customFaqs={okotoksFaqs} />

      {/* Hero */}
      <section className="bg-neutral-900 py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-primary-400 mb-6">
              <MapPin className="w-5 h-5" />
              <span className="font-medium">Serving Okotoks, Alberta</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Parking Lot Line Painting in Okotoks
            </h1>
            <p className="text-xl text-white/70 mb-8">
              Professional striping services for Okotoks and the Foothills region. 
              Quality line painting for retail centers, office complexes, and 
              residential communities.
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

      {/* About Okotoks Service */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-6">
                Okotoks Line Painting Services
              </h2>
              <div className="space-y-4 text-neutral-600">
                <p>
                  Nestled along the Sheep River, Okotoks has grown from a small town 
                  into a vibrant community of over 30,000 residents. With this growth 
                  has come expanded commercial development along Highway 2A and 
                  throughout the community.
                </p>
                <p>
                  {siteConfig.businessName} serves Okotoks property owners with the 
                  same professional service we provide throughout the Calgary region. 
                  Located just 20 minutes south of Calgary, Okotoks is a convenient 
                  addition to our service routes.
                </p>
                <p>
                  Whether you manage a retail plaza in downtown Okotoks, an office 
                  building along the highway, or a condo complex in one of the newer 
                  communities, we can help keep your parking areas safe and professional.
                </p>
              </div>
            </div>
            <div className="bg-neutral-100 rounded-2xl aspect-[4/3] flex items-center justify-center">
              <p className="text-neutral-500 text-sm">[Okotoks project photo placeholder]</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-12 text-center">
            Services Available in Okotoks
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

      {/* Okotoks Areas */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-6 text-center">
            Serving Okotoks & Surrounding Areas
          </h2>
          <p className="text-center text-neutral-600 mb-12 max-w-2xl mx-auto">
            From the historic downtown to the newest developments, we service 
            commercial properties throughout Okotoks.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {okotoksAreas.map((area) => (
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
        title="Okotoks Line Painting FAQ"
        subtitle="Common questions about our Okotoks services"
        faqs={okotoksFaqs}
      />

      {/* Other Locations */}
      <section className="py-12 bg-white border-t border-neutral-100">
        <div className="container-custom">
          <p className="text-center text-neutral-600 mb-6">
            We also serve these nearby communities:
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {["Calgary", "Airdrie", "Cochrane", "Chestermere"].map((city) => (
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
        title="Ready for Professional Line Painting in Okotoks?"
        subtitle="Get a free quote for your Okotoks property today."
      />
    </>
  );
}
