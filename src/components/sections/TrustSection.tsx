import { Shield, Clock, Award, Users, CheckCircle } from "lucide-react";
import { siteConfig } from "@/lib/config";

const trustItems = [
  {
    icon: Shield,
    title: siteConfig.insuredText,
    description: "Full liability coverage for every project",
  },
  {
    icon: Clock,
    title: "24-Hour Quotes",
    description: "Fast response, often same-day",
  },
  {
    icon: Award,
    title: `${siteConfig.yearsInBusiness} Years Experience`,
    description: "Proven track record in Calgary",
  },
  {
    icon: Users,
    title: "100+ Properties Served",
    description: "Trusted by property managers",
  },
];

export default function TrustSection() {
  return (
    <section className="py-12 bg-white border-y border-neutral-100">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {trustItems.map((item) => (
            <div key={item.title} className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-primary-50 rounded-xl flex items-center justify-center">
                <item.icon className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="font-heading font-bold text-neutral-900 mb-1">
                {item.title}
              </h3>
              <p className="text-sm text-neutral-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialPlaceholder() {
  return (
    <section className="section-padding bg-neutral-100">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-4">
            Trusted by Calgary Property Managers
          </h2>
          <p className="text-lg text-neutral-600">
            We&apos;ve helped commercial properties across Calgary look their best
          </p>
        </div>

        {/* Placeholder testimonials */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-xl p-8 shadow-sm">
              <div className="flex items-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className="w-5 h-5 text-primary-400 fill-primary-400"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-neutral-600 mb-4 italic">
                &quot;Professional work and great communication. Our parking lot looks brand new.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-neutral-200 rounded-full" />
                <div>
                  <p className="font-semibold text-neutral-900 text-sm">
                    Property Manager
                  </p>
                  <p className="text-neutral-500 text-xs">
                    Calgary Commercial Property
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-neutral-500 mt-8">
          Replace with actual testimonials when available
        </p>
      </div>
    </section>
  );
}
