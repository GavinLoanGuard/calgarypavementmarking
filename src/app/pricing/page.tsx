import { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Phone, Calculator, AlertCircle } from "lucide-react";
import CTASection from "@/components/sections/CTASection";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Parking Lot Striping Cost Calgary | Line Painting Prices",
  description:
    "How much does parking lot striping cost in Calgary? Honest pricing guide: $0.50–$1.50/linear foot for standard lines. Free quotes within 24 hours.",
  openGraph: {
    title: "Parking Lot Striping Cost Calgary | Line Painting Prices",
    description:
      "Transparent pricing for parking lot line painting in Calgary. Get a free quote within 24 hours.",
  },
};

const pricingTiers = [
  {
    name: "Small Lot",
    stalls: "Up to 30 stalls",
    priceRange: "$350 – $700",
    description: "Ideal for strip mall units, small offices, and medical clinics.",
    includes: [
      "All parking stall lines",
      "Standard 4\" white lines",
      "Surface blow-off prep",
      "Traffic-ready in 2 hours",
    ],
    popular: false,
  },
  {
    name: "Mid-Size Lot",
    stalls: "30–100 stalls",
    priceRange: "$700 – $2,000",
    description: "The most common job size. Retail plazas, condo complexes, light industrial.",
    includes: [
      "All parking stall lines",
      "4\" or 6\" line options",
      "Directional arrows",
      "Handicap stall marking",
      "Surface prep included",
    ],
    popular: true,
  },
  {
    name: "Large Property",
    stalls: "100+ stalls",
    priceRange: "Custom Quote",
    description: "Shopping centers, industrial parks, multi-building complexes.",
    includes: [
      "Full layout planning",
      "All line types included",
      "Fire lane marking",
      "Custom stencils",
      "Flexible scheduling",
      "Volume pricing",
    ],
    popular: false,
  },
];

const lineTypePricing = [
  { type: "Standard parking stall lines (4\")", price: "$0.50 – $0.80 / linear foot" },
  { type: "Wide lines (6\")", price: "$0.65 – $1.00 / linear foot" },
  { type: "Fire lane curb painting", price: "$1.00 – $1.50 / linear foot" },
  { type: "Directional arrows", price: "$20 – $40 each" },
  { type: "Handicap symbol (ADA)", price: "$35 – $60 each" },
  { type: "Stop bar (24\" wide)", price: "$1.00 – $1.50 / linear foot" },
  { type: "\"Reserved\" or custom stencil", price: "$25 – $50 each" },
  { type: "Warehouse floor safety lanes", price: "$0.80 – $1.50 / linear foot" },
];

const costFactors = [
  {
    factor: "Lot Size",
    impact: "Biggest driver",
    detail:
      "More stalls = more linear feet of paint. Larger lots also benefit from volume pricing.",
  },
  {
    factor: "Surface Condition",
    impact: "Moderate",
    detail:
      "Fresh asphalt is easy. Cracked, dirty, or heavily faded lots need more prep time.",
  },
  {
    factor: "Number of Line Types",
    impact: "Moderate",
    detail:
      "A basic re-stripe is cheaper than adding fire lanes, new arrows, and stencils.",
  },
  {
    factor: "Scheduling",
    impact: "Minor",
    detail:
      "Evening or weekend work may carry a small premium, though we try to keep it minimal.",
  },
  {
    factor: "Paint Type",
    impact: "Minor–Moderate",
    detail:
      "Standard traffic paint is cost-effective. Epoxy (for warehouses) and thermoplastic cost more but last longer.",
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-neutral-900 text-white section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary-500/20 text-primary-300 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              <Calculator className="w-4 h-4" />
              Transparent Pricing
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              How Much Does Parking Lot Striping Cost in Calgary?
            </h1>
            <p className="text-xl text-neutral-300 mb-8">
              Most Calgary parking lots cost{" "}
              <strong className="text-white">$350 to $2,500</strong> to stripe or
              re-stripe. Here's exactly what affects the price — and how to get an
              accurate quote fast.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Get a Free Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a href={`tel:${siteConfig.phoneClean}`} className="btn-outline-white">
                <Phone className="w-4 h-4" />
                {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick answer box */}
      <section className="bg-primary-50 border-b border-primary-100 py-8">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-1">$0.50–$1.50</div>
              <div className="text-neutral-700 font-medium">Per linear foot</div>
              <div className="text-sm text-neutral-500 mt-1">Standard striping</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-1">$350–$700</div>
              <div className="text-neutral-700 font-medium">Small lot (30 stalls)</div>
              <div className="text-sm text-neutral-500 mt-1">Typical starting range</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-1">24 hrs</div>
              <div className="text-neutral-700 font-medium">Quote turnaround</div>
              <div className="text-sm text-neutral-500 mt-1">Often from photos alone</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-4">
              Pricing by Lot Size
            </h2>
            <p className="text-lg text-neutral-600">
              These ranges reflect typical Calgary jobs. Your exact price depends on
              layout, line types, and surface condition.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl border-2 p-8 flex flex-col ${
                  tier.popular
                    ? "border-primary-500 shadow-lg shadow-primary-100"
                    : "border-neutral-200"
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-500 text-white text-sm font-bold px-4 py-1 rounded-full">
                    Most Common
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-heading font-bold text-neutral-900 mb-1">
                    {tier.name}
                  </h3>
                  <div className="text-sm text-neutral-500 mb-3">{tier.stalls}</div>
                  <div className="text-3xl font-bold text-primary-600">{tier.priceRange}</div>
                </div>
                <p className="text-neutral-600 text-sm mb-6">{tier.description}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {tier.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-neutral-700">
                      <CheckCircle2 className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className={tier.popular ? "btn-primary" : "btn-outline"}>
                  Get a Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Line Type Pricing */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-heading font-bold text-neutral-900 mb-4">
                Pricing by Line Type
              </h2>
              <p className="text-neutral-600">
                Need fire lanes, stencils, or warehouse markings added? Here's how
                individual elements are typically priced.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
              {lineTypePricing.map((item, index) => (
                <div
                  key={item.type}
                  className={`flex justify-between items-center px-6 py-4 ${
                    index !== lineTypePricing.length - 1 ? "border-b border-neutral-100" : ""
                  }`}
                >
                  <span className="text-neutral-800 font-medium">{item.type}</span>
                  <span className="text-primary-600 font-bold text-sm whitespace-nowrap ml-4">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4 mt-6">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-800">
                <strong>Heads up:</strong> All prices are guidelines based on typical Calgary
                jobs. Surface prep, lot complexity, and access can affect the final price.
                We'll give you a firm number before any work begins — no surprises.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What affects cost */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-heading font-bold text-neutral-900 mb-4">
                What Affects the Cost?
              </h2>
              <p className="text-neutral-600">
                Five factors determine where your job falls in the range above.
              </p>
            </div>

            <div className="space-y-4">
              {costFactors.map((factor) => (
                <div
                  key={factor.factor}
                  className="flex gap-4 p-6 bg-neutral-50 rounded-xl"
                >
                  <div className="flex-shrink-0 w-32">
                    <div className="font-bold text-neutral-900 text-sm">{factor.factor}</div>
                    <div className="text-xs text-primary-600 font-medium mt-0.5">
                      {factor.impact}
                    </div>
                  </div>
                  <p className="text-neutral-600 text-sm leading-relaxed">{factor.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Restriping vs New */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-heading font-bold text-neutral-900 mb-6 text-center">
              Re-Striping vs. New Layout — Is There a Price Difference?
            </h2>
            <div className="bg-white rounded-2xl border border-neutral-200 p-8 space-y-6">
              <div>
                <h3 className="font-bold text-neutral-900 mb-2">
                  Re-Striping Over Existing Lines
                </h3>
                <p className="text-neutral-600">
                  If the layout is staying the same, this is the most affordable option.
                  We follow existing lines, so there's minimal measuring and layout time.
                  Good surface condition means we can move fast.
                </p>
              </div>
              <hr className="border-neutral-100" />
              <div>
                <h3 className="font-bold text-neutral-900 mb-2">New Layout on Existing Lot</h3>
                <p className="text-neutral-600">
                  Changing stall angles, adding aisles, or optimizing flow costs more due
                  to layout planning and chalk-line work. But this often pays for itself —
                  we regularly add 10–20% more stalls through smarter layout.
                </p>
              </div>
              <hr className="border-neutral-100" />
              <div>
                <h3 className="font-bold text-neutral-900 mb-2">Fresh Asphalt (New Lot)</h3>
                <p className="text-neutral-600">
                  New asphalt needs to cure before painting — usually 30 days. Striping
                  fresh asphalt is actually easier than re-striping faded lots, so pricing
                  is similar. We coordinate directly with paving contractors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to get a quote */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-heading font-bold text-neutral-900 mb-4">
              How to Get an Accurate Quote
            </h2>
            <p className="text-lg text-neutral-600 mb-10">
              Most quotes don't require a site visit. Here's the fastest way to get a
              number from us.
            </p>
            <div className="grid sm:grid-cols-3 gap-6 text-left mb-10">
              {[
                {
                  step: "1",
                  title: "Snap Some Photos",
                  desc: "Take wide shots of the full lot plus any areas needing special attention (faded areas, curbs, entrances).",
                },
                {
                  step: "2",
                  title: "Tell Us What You Need",
                  desc: "Re-stripe the same layout? Add fire lanes? New stall count? The more detail, the faster we can quote.",
                },
                {
                  step: "3",
                  title: "Get Your Quote in 24 Hours",
                  desc: "We'll send a detailed line-item quote. No pressure, no obligation.",
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-500 text-white font-bold flex items-center justify-center flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <div className="font-bold text-neutral-900 mb-1">{item.title}</div>
                    <p className="text-sm text-neutral-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Request a Free Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a href={`tel:${siteConfig.phoneClean}`} className="btn-outline">
                <Phone className="w-4 h-4" />
                Call {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready for a Real Number?"
        subtitle={`Send us photos and we'll have a detailed quote back to you within 24 hours. Serving Calgary, Airdrie, Okotoks, Cochrane and surrounding areas.`}
        variant="primary"
      />
    </>
  );
}
