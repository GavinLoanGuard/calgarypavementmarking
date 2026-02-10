import Link from "next/link";
import { ArrowRight, Paintbrush, RefreshCw, Flame, Stamp, Warehouse, Zap } from "lucide-react";
import { services } from "@/lib/config";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  paintbrush: Paintbrush,
  refreshCw: RefreshCw,
  flame: Flame,
  stamp: Stamp,
  warehouse: Warehouse,
  zap: Zap,
};

interface ServicesGridProps {
  title?: string;
  subtitle?: string;
  limit?: number;
  showCTA?: boolean;
}

export default function ServicesGrid({ 
  title = "Our Services",
  subtitle = "Complete parking lot and pavement marking solutions for commercial properties",
  limit,
  showCTA = true
}: ServicesGridProps) {
  const displayServices = limit ? services.slice(0, limit) : services;

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-neutral-900 mb-4">
            {title}
          </h2>
          <p className="text-lg text-neutral-600">
            {subtitle}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayServices.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Paintbrush;
            
            return (
              <Link
                key={service.id}
                href={`/services/${service.id}`}
                className="group card card-hover p-8"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-100 transition-colors">
                  <IconComponent className="w-7 h-7 text-primary-600" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-heading font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {service.name}
                </h3>
                <p className="text-neutral-600 mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-neutral-600">
                      <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Link */}
                <div className="flex items-center gap-2 text-primary-600 font-medium group-hover:gap-3 transition-all">
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* CTA */}
        {showCTA && limit && limit < services.length && (
          <div className="text-center mt-12">
            <Link href="/services" className="btn-outline">
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
