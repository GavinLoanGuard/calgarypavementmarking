import Link from "next/link";
import { Phone, ArrowRight, CheckCircle2, Clock, Shield, Star } from "lucide-react";
import { siteConfig } from "@/lib/config";

interface HeroProps {
  title: string;
  subtitle: string;
  location?: string;
  showEstimator?: boolean;
}

export default function Hero({ title, subtitle, location, showEstimator = false }: HeroProps) {
  return (
    <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center bg-neutral-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-900/95 to-neutral-800" />
        
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        {/* Decorative lines - representing road markings */}
        <div className="absolute bottom-0 left-0 right-0 h-32 opacity-10">
          <div className="absolute bottom-8 left-[10%] w-1 h-16 bg-primary-500" />
          <div className="absolute bottom-8 left-[15%] w-1 h-16 bg-primary-500" />
          <div className="absolute bottom-8 left-[20%] w-1 h-16 bg-primary-500" />
          <div className="absolute bottom-8 right-[10%] w-1 h-16 bg-primary-500" />
          <div className="absolute bottom-8 right-[15%] w-1 h-16 bg-primary-500" />
          <div className="absolute bottom-8 right-[20%] w-1 h-16 bg-primary-500" />
        </div>

        {/* Accent glow */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 pt-20 lg:pt-24 pb-8 lg:pb-16">
        <div className="max-w-4xl">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 mb-8 animate-fade-in">
            <Star className="w-4 h-4 text-primary-400 fill-primary-400" />
            <span className="text-sm text-white/80">
              Trusted by Calgary property managers
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-white leading-tight mb-6 animate-slide-up">
            {title}
            {location && (
              <span className="text-primary-400"> in {location}</span>
            )}
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-white/70 mb-8 max-w-2xl animate-slide-up animate-delay-100">
            {subtitle}
          </p>

          {/* Value Props */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 mb-10 animate-slide-up animate-delay-200">
            <div className="flex items-center gap-2 text-white/80">
              <Clock className="w-5 h-5 text-primary-400" />
              <span>Quote in 24 hours</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <Shield className="w-5 h-5 text-primary-400" />
              <span>{siteConfig.insuredText}</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <CheckCircle2 className="w-5 h-5 text-primary-400" />
              <span>Night & weekend work</span>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 animate-slide-up animate-delay-300">
            <Link
              href="/contact"
              className="btn-primary text-lg px-8 py-4"
            >
              Get a Free Quote
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href={`tel:${siteConfig.phoneClean}`}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-200"
              data-gtm-event="click-to-call"
              data-gtm-location="hero"
            >
              <Phone className="w-5 h-5" />
              Call {siteConfig.phone}
            </a>
          </div>

          {/* Service Area Tag */}
          <p className="mt-10 text-sm text-white/50 animate-fade-in animate-delay-400">
            Serving {siteConfig.serviceAreas.join(" • ")}
          </p>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-neutral-50 to-transparent" />
    </section>
  );
}
