import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, CheckCircle, ArrowRight, Phone } from "lucide-react";
import { siteConfig, services } from "@/lib/config";
import { BreadcrumbSchema, FAQSchema } from "@/components/layout/Schema";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Parking Lot Line Painting Calgary | Professional Striping Services",
  description:
    "Calgary's trusted parking lot striping contractor. Professional line painting for commercial properties across Calgary from downtown to the industrial parks. Fast quotes, quality work.",
  alternates: {
    canonical: `${siteConfig.url}/calgary`,
  },
  openGraph: {
    title: "Parking Lot Line Painting Calgary",
    description:
      "Professional parking lot striping services for Calgary commercial properties. Fast quotes, night/weekend work available.",
  },
};

const calgaryAreas = [
  "Downtown Calgary",
  "Beltline",
  "NE Industrial",
  "SE Industrial",
  "Chinook",
  "Deerfoot City",
  "University District",
  "Signal Hill",
  "Shawnessy",
  "Country Hills",
  "Balzac",
  "CrossIron Mills Area",
];

const calgaryFaqs = [
  {
    question: "What areas of Calgary do you service?",
    answer:
      "We service all areas of Calgary including downtown, Beltline, NE and SE industrial parks, and all residential and commercial areas. We also serve surrounding communities like Airdrie, Okotoks, Cochrane, and Chestermere.",
  },
  {
    question: "How long is the line painting season in Calgary?",
    answer:
      "Calgary's line painting season typically runs from April through October, depending on weather conditions. We need temperatures above 10°C and dry conditions for paint application. Our short summers mean we work efficiently to serve all our clients.",
  },
  {
    question: "Do you work on Calgary's industrial properties?",
    answer:
      "Absolutely! We specialize in industrial properties throughout Calgary's NE and SE industrial parks. We handle large lots, warehouse floor marking, and can coordinate with your operational schedule to minimize disruption.",
  },
  {
    question: "Can you handle downtown Calgary parking structures?",
    answer:
      "Yes, we work on indoor parking structures and parkades throughout downtown Calgary. Our equipment is suitable for enclosed spaces, and we use appropriate coatings for concrete surfaces.",
  },
];

export default function CalgaryPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Calgary", url: `${siteConfig.url}/calgary` },
        ]}
      />
      <FAQSchema customFaqs={calgaryFaqs} />

      {/* Hero */}
      <section className="bg-neutral-900 py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-primary-400 mb-6">
              <MapPin className="w-5 h-5" />
              <span className="font-medium">Serving Calgary, Alberta</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Parking Lot Line Painting in Calgary
            </h1>
            <p className="text-xl text-white/70 mb-8">
              Professional striping services for commercial properties across Calgary. 
              From downtown parkades to industrial lots, we deliver crisp, durable 
              lines that enhance safety and appearance.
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

      {/* About Calgary Service */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-6">
                Calgary&apos;s Trusted Line Painting Contractor
              </h2>
              <div className="space-y-4 text-neutral-600">
                <p>
                  As Calgary&apos;s largest city with over 1.3 million residents, there&apos;s 
                  no shortage of parking lots that need professional maintenance. 
                  {siteConfig.businessName} has been serving Calgary&apos;s commercial 
                  property owners for over {siteConfig.yearsInBusiness} years.
                </p>
                <p>
                  We understand Calgary&apos;s unique challenges: harsh winters that fade 
                  lines quickly, hot summers perfect for painting, and the need for 
                  flexible scheduling around tenant and customer traffic. Our team 
                  works efficiently during Calgary&apos;s prime painting season to keep 
                  your property looking its best.
                </p>
                <p>
                  From the bustling retail centers along Macleod Trail to the industrial 
                  parks in the NE and SE, we&apos;ve striped properties across every 
                  quadrant of the city.
                </p>
              </div>
            </div>
            <div className="bg-neutral-100 rounded-2xl aspect-[4/3] flex items-center justify-center">
              <p className="text-neutral-500 text-sm">[Calgary skyline or project photo]</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services in Calgary */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-12 text-center">
            Our Calgary Services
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

      {/* Calgary Areas */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-6 text-center">
            Serving All Calgary Areas
          </h2>
          <p className="text-center text-neutral-600 mb-12 max-w-2xl mx-auto">
            No matter where your property is located in Calgary, we can help. 
            Our team services commercial properties throughout the city.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {calgaryAreas.map((area) => (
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

      {/* Why Calgary Chooses Us */}
      <section className="section-padding bg-neutral-900">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-12 text-center">
            Why Calgary Property Managers Choose Us
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Local Expertise",
                desc: "We know Calgary's climate and work within optimal conditions for lasting results.",
              },
              {
                title: "Fast Response",
                desc: "Based in Calgary, we can quote and schedule quickly during peak season.",
              },
              {
                title: "Flexible Hours",
                desc: "Night and weekend work to minimize disruption to your business.",
              },
              {
                title: "Quality Guaranteed",
                desc: "Professional equipment and materials backed by our satisfaction guarantee.",
              },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <h3 className="font-heading font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calgary FAQ */}
      <FAQSection
        title="Calgary Line Painting FAQ"
        subtitle="Common questions about our Calgary services"
        faqs={calgaryFaqs}
      />

      {/* Other Locations */}
      <section className="py-12 bg-white border-t border-neutral-100">
        <div className="container-custom">
          <p className="text-center text-neutral-600 mb-6">
            We also serve these nearby communities:
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {["Airdrie", "Okotoks", "Cochrane", "Chestermere"].map((city) => (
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
        title="Ready for Professional Line Painting in Calgary?"
        subtitle="Get a free quote for your Calgary property today."
      />
    </>
  );
}
