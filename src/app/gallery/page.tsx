import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { BreadcrumbSchema } from "@/components/layout/Schema";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Project Gallery | Before & After Line Painting",
  description:
    "See our parking lot line painting work across Calgary. Before and after photos of striping, fire lanes, stencils, and warehouse floor marking projects.",
  alternates: {
    canonical: `${siteConfig.url}/gallery`,
  },
};

// Placeholder gallery items - replace with real projects
const galleryItems = [
  {
    id: 1,
    title: "Retail Plaza Restriping",
    location: "Calgary NE",
    category: "Restriping",
    stalls: "120 stalls",
  },
  {
    id: 2,
    title: "Industrial Warehouse Floor",
    location: "Calgary SE",
    category: "Warehouse Marking",
    stalls: "15,000 sq ft",
  },
  {
    id: 3,
    title: "Condo Parking Garage",
    location: "Downtown Calgary",
    category: "Line Painting",
    stalls: "85 stalls",
  },
  {
    id: 4,
    title: "Shopping Center Fire Lanes",
    location: "Airdrie",
    category: "Fire Lanes",
    stalls: "400 linear feet",
  },
  {
    id: 5,
    title: "Medical Office Complex",
    location: "Calgary SW",
    category: "Full Layout",
    stalls: "200 stalls",
  },
  {
    id: 6,
    title: "Distribution Center",
    location: "Calgary SE",
    category: "Warehouse Marking",
    stalls: "25,000 sq ft",
  },
];

export default function GalleryPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Gallery", url: `${siteConfig.url}/gallery` },
        ]}
      />

      {/* Hero */}
      <section className="bg-neutral-900 py-20 lg:py-28">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Our Work
            </h1>
            <p className="text-xl text-white/70">
              See the quality and precision we bring to every project. 
              From small lots to large commercial properties.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                {/* Before/After Placeholder */}
                <div className="relative aspect-[4/3] bg-neutral-100">
                  <div className="absolute inset-0 flex">
                    <div className="w-1/2 bg-neutral-200 flex items-center justify-center border-r border-neutral-300">
                      <span className="text-neutral-500 text-xs font-medium">
                        BEFORE
                      </span>
                    </div>
                    <div className="w-1/2 bg-neutral-100 flex items-center justify-center">
                      <span className="text-neutral-500 text-xs font-medium">
                        AFTER
                      </span>
                    </div>
                  </div>
                  {/* Slider indicator */}
                  <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-white shadow-lg" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
                    <span className="text-neutral-400 text-xs">↔</span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-primary-50 text-primary-600 text-xs font-medium rounded">
                      {item.category}
                    </span>
                    <span className="text-neutral-400 text-xs">{item.stalls}</span>
                  </div>
                  <h3 className="font-heading font-bold text-neutral-900 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-600">{item.location}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Placeholder Note */}
          <div className="mt-12 p-6 bg-neutral-50 rounded-xl text-center">
            <p className="text-neutral-600 mb-2">
              <strong>Note:</strong> Replace placeholder images with actual before/after 
              project photos.
            </p>
            <p className="text-sm text-neutral-500">
              Recommended image size: 800x600px or 4:3 aspect ratio
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-neutral-900">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "500+", label: "Projects Completed" },
              { number: "10+", label: "Years Experience" },
              { number: "100%", label: "Satisfaction Rate" },
              { number: "24hr", label: "Quote Turnaround" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl md:text-5xl font-heading font-bold text-primary-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to Transform Your Parking Lot?"
        subtitle="Get a free quote and see what we can do for your property."
      />
    </>
  );
}
