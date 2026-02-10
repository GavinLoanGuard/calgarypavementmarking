import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle, ArrowRight, Phone } from "lucide-react";
import { services, siteConfig, faqs } from "@/lib/config";
import { ServiceSchema, BreadcrumbSchema, FAQSchema } from "@/components/layout/Schema";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";

// Generate static params for all services
export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.id,
  }));
}

// Generate metadata for each service
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: `${service.name} Calgary | ${siteConfig.businessName}`,
    description: `${service.description} Professional ${service.shortName.toLowerCase()} services in Calgary, Airdrie, Okotoks, and Cochrane. Fast quotes, quality work.`,
    alternates: {
      canonical: `${siteConfig.url}/services/${slug}`,
    },
    openGraph: {
      title: `${service.name} Calgary`,
      description: service.description,
      url: `${siteConfig.url}/services/${slug}`,
    },
  };
}

// Extended content for each service
const serviceContent: Record<
  string,
  {
    heroSubtitle: string;
    benefits: string[];
    process: { title: string; desc: string }[];
    faqs: { question: string; answer: string }[];
  }
> = {
  "parking-lot-line-painting": {
    heroSubtitle:
      "Fresh, visible parking stall lines that guide traffic safely and maximize your lot capacity. Professional-grade equipment for crisp, straight lines every time.",
    benefits: [
      "Maximize parking capacity with optimized layouts",
      "Improve traffic flow and reduce confusion",
      "Enhance property appearance and curb appeal",
      "Meet accessibility requirements",
      "Quick-dry paint minimizes downtime",
      "Night and weekend scheduling available",
    ],
    process: [
      { title: "Site Assessment", desc: "We review your lot layout, surface condition, and specific requirements." },
      { title: "Layout Planning", desc: "Optimize stall count and traffic flow, ensuring code compliance." },
      { title: "Surface Prep", desc: "Clean the surface and remove debris for optimal paint adhesion." },
      { title: "Precision Striping", desc: "Apply paint with commercial equipment for straight, consistent lines." },
    ],
    faqs: [
      { question: "How long does parking lot striping take?", answer: "Most parking lots (50-100 stalls) can be completed in one night. Larger lots may take 2-3 nights. We schedule work to minimize disruption to your business." },
      { question: "What type of paint do you use?", answer: "We use premium traffic paint specifically designed for parking lots. It's fast-drying, durable, and formulated for Calgary's climate with excellent visibility in all conditions." },
      { question: "Can you stripe over existing lines?", answer: "Yes, restriping over existing lines is common. If lines are badly faded or the layout is changing, we may apply a base coat first for best results." },
    ],
  },
  restriping: {
    heroSubtitle:
      "Restore faded lines to like-new condition. Keep your lot looking professional and your traffic flowing safely with regular restriping maintenance.",
    benefits: [
      "Restore visibility without full repaving",
      "Match or improve existing layout",
      "Cost-effective maintenance solution",
      "Extend pavement life with proper markings",
      "Same-day turnaround available for smaller lots",
      "Volume discounts for property managers",
    ],
    process: [
      { title: "Condition Review", desc: "Assess current line visibility and surface condition." },
      { title: "Layout Confirmation", desc: "Verify existing layout or discuss improvements." },
      { title: "Prep Work", desc: "Clean surface and address any minor repairs." },
      { title: "Precise Restriping", desc: "Apply fresh paint following existing or new layout." },
    ],
    faqs: [
      { question: "How often should I restripe my parking lot?", answer: "Most lots need restriping every 2-4 years depending on traffic volume and weather exposure. High-traffic retail lots may need annual touch-ups." },
      { question: "Can you change the layout during restriping?", answer: "Absolutely! Restriping is a great opportunity to optimize your layout. We can add stalls, improve flow, or update for accessibility compliance." },
      { question: "What if some lines are more faded than others?", answer: "We can do targeted restriping of high-wear areas like entrances and drive lanes, or full-lot restriping. We'll recommend the most cost-effective approach." },
    ],
  },
  "fire-lane-curb-painting": {
    heroSubtitle:
      "Keep your property compliant and emergency-ready with professional fire lane marking. Red curbs, stenciled warnings, and clear fire access zones.",
    benefits: [
      "Meet fire code requirements",
      "Avoid costly violations and fines",
      "Clear emergency vehicle access",
      "Durable curb paint that lasts",
      "\"No Parking\" stencils included",
      "Reflective options for night visibility",
    ],
    process: [
      { title: "Code Review", desc: "Verify fire lane requirements with local codes." },
      { title: "Area Prep", desc: "Clean curbs and remove old paint if needed." },
      { title: "Curb Painting", desc: "Apply code-compliant red or yellow curb paint." },
      { title: "Stencil Application", desc: "Add required \"No Parking\" and \"Fire Lane\" markings." },
    ],
    faqs: [
      { question: "What color should fire lanes be?", answer: "Fire lanes are typically marked with red curbs and white lettering. Some jurisdictions allow yellow. We'll ensure your markings meet local Calgary fire code requirements." },
      { question: "How wide does a fire lane need to be?", answer: "Fire lanes typically require 20 feet of unobstructed width for emergency vehicle access. We'll verify requirements with your local fire marshal if needed." },
      { question: "Can you add \"No Parking\" signs?", answer: "While we focus on pavement marking, we can coordinate with sign installers or recommend local suppliers for complete fire lane compliance." },
    ],
  },
  "stencils-markings": {
    heroSubtitle:
      "Arrows, stop bars, handicap symbols, reserved stalls, and custom text. Clear directional guidance for safer, more organized parking lots.",
    benefits: [
      "Improve traffic flow with arrows",
      "ADA-compliant accessible symbols",
      "Custom text and reserved stall marking",
      "Stop bars and crosswalks",
      "Loading zone designation",
      "Company logos available",
    ],
    process: [
      { title: "Symbol Planning", desc: "Determine stencil types, locations, and quantities." },
      { title: "Surface Prep", desc: "Clean target areas for optimal paint adhesion." },
      { title: "Precise Placement", desc: "Position stencils per layout plan and code requirements." },
      { title: "Application", desc: "Apply paint through commercial stencils for crisp results." },
    ],
    faqs: [
      { question: "What sizes are handicap symbols?", answer: "Standard handicap symbols are 36\" x 36\" per ADA guidelines. We use the correct International Symbol of Accessibility and can include \"Van Accessible\" markings where required." },
      { question: "Can you do custom logos or text?", answer: "Yes! We can create custom stencils for company logos, reserved names, or special messaging. Custom stencils require 1-2 weeks lead time." },
      { question: "How many arrows does a typical lot need?", answer: "This varies by layout, but most lots need 4-12 directional arrows plus stop bars at exits. We'll include a count in your quote." },
    ],
  },
  "warehouse-floor-markings": {
    heroSubtitle:
      "Safety lanes, forklift paths, pedestrian walkways, and hazard zones. OSHA-compliant floor marking for industrial facilities and warehouses. Year-round availability—indoor work isn't weather dependent.",
    benefits: [
      "OSHA color-coded safety zones",
      "Forklift and pedestrian lane separation",
      "Hazard and equipment boundary marking",
      "Durable epoxy options for high-traffic areas",
      "Minimal production downtime",
      "Year-round service—weather doesn't affect indoor work",
    ],
    process: [
      { title: "Safety Planning", desc: "Review traffic flow, equipment zones, and OSHA requirements." },
      { title: "Floor Assessment", desc: "Evaluate concrete condition and recommend coating type." },
      { title: "Area Preparation", desc: "Clean and prep floor for maximum adhesion." },
      { title: "Marking Application", desc: "Apply safety lanes and zone markings per spec." },
    ],
    faqs: [
      { question: "What colors are used for warehouse floor marking?", answer: "OSHA recommends: Yellow for caution/aisles, White for equipment/fixtures, Blue for information, Green for safety equipment, Orange for inspection areas, and Red for fire equipment." },
      { question: "Paint or tape for warehouse floors?", answer: "Paint is more durable and cost-effective long-term. We use epoxy-based paints that withstand forklift traffic. Tape can work for temporary layouts." },
      { question: "Can you work around our production schedule?", answer: "Yes! We often do warehouse work in phases or during shift changes. Our quick-cure coatings allow traffic in as little as 4 hours." },
    ],
  },
  "thermoplastic-line-marking": {
    heroSubtitle:
      "Maximum durability for high-traffic areas. Thermoplastic markings last 3-5x longer than paint—ideal for parking garages, busy retail lots, and properties where longevity matters most.",
    benefits: [
      "3-5x longer lifespan than standard paint",
      "Excellent for parking garages and high-traffic areas",
      "Retro-reflective options for night visibility",
      "Superior adhesion to concrete and asphalt",
      "Lower lifetime cost despite higher upfront investment",
      "Resistant to snow plowing and heavy traffic",
    ],
    process: [
      { title: "Surface Evaluation", desc: "Assess pavement condition and confirm thermoplastic suitability." },
      { title: "Surface Prep", desc: "Clean and prime surface for maximum adhesion." },
      { title: "Heat Application", desc: "Apply molten thermoplastic with precision equipment." },
      { title: "Quality Check", desc: "Verify thickness, adhesion, and reflectivity meet specs." },
    ],
    faqs: [
      { question: "When should I choose thermoplastic over paint?", answer: "Thermoplastic is best for high-traffic areas, parking garages, properties with frequent snow plowing, and anywhere you want maximum durability. The higher upfront cost pays off in 2-3x longer intervals between restriping." },
      { question: "Can thermoplastic be applied over existing paint?", answer: "Yes, in most cases. We'll assess the existing surface condition and recommend the best approach. Proper surface prep is key to adhesion." },
      { question: "Is thermoplastic available year-round?", answer: "Thermoplastic requires warm conditions for proper application—typically above 15°C. Our season runs May through September in Calgary. For off-season needs, we can use high-durability paint alternatives." },
    ],
  },
};

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);

  if (!service) {
    notFound();
  }

  const content = serviceContent[slug] || {
    heroSubtitle: service.description,
    benefits: service.features,
    process: [],
    faqs: [],
  };

  // Get other services for cross-linking
  const otherServices = services.filter((s) => s.id !== slug);

  return (
    <>
      <ServiceSchema
        serviceName={service.name}
        serviceDescription={service.description}
        serviceUrl={`${siteConfig.url}/services/${slug}`}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Services", url: `${siteConfig.url}/services` },
          { name: service.name, url: `${siteConfig.url}/services/${slug}` },
        ]}
      />
      {content.faqs.length > 0 && <FAQSchema customFaqs={content.faqs} />}

      {/* Hero */}
      <section className="bg-neutral-900 py-20 lg:py-28">
        <div className="container-custom">
          <div className="max-w-3xl">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 mb-6 transition-colors"
            >
              ← All Services
            </Link>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              {service.name}
            </h1>
            <p className="text-xl text-white/70 mb-8">{content.heroSubtitle}</p>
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

      {/* Benefits */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-6">
                Benefits of Professional {service.shortName}
              </h2>
              <ul className="space-y-4">
                {content.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-primary-500 flex-shrink-0 mt-0.5" />
                    <span className="text-neutral-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-neutral-100 rounded-2xl aspect-video flex items-center justify-center">
              <p className="text-neutral-500 text-sm">
                [Service photo placeholder]
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      {content.process.length > 0 && (
        <section className="section-padding bg-neutral-50">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-12 text-center">
              Our {service.shortName} Process
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {content.process.map((step, index) => (
                <div key={step.title} className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary-500 rounded-2xl flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">{index + 1}</span>
                  </div>
                  <h3 className="font-heading font-bold text-neutral-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-neutral-600 text-sm">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Service-specific FAQ */}
      {content.faqs.length > 0 && (
        <FAQSection
          title={`${service.shortName} FAQ`}
          subtitle={`Common questions about our ${service.shortName.toLowerCase()} services`}
          faqs={content.faqs}
        />
      )}

      {/* Other Services */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-3xl font-heading font-bold text-neutral-900 mb-8 text-center">
            Other Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherServices.map((s) => (
              <Link
                key={s.id}
                href={`/services/${s.id}`}
                className="p-6 bg-neutral-50 rounded-xl hover:bg-primary-50 transition-colors group"
              >
                <h3 className="font-heading font-bold text-neutral-900 group-hover:text-primary-600 transition-colors mb-2">
                  {s.shortName}
                </h3>
                <p className="text-sm text-neutral-600 line-clamp-2">
                  {s.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title={`Ready for Professional ${service.shortName}?`}
        subtitle="Get a free, no-obligation quote within 24 hours."
      />
    </>
  );
}
