import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig, services, locations } from "@/lib/config";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-white">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <span className="font-heading font-bold text-lg">
                {siteConfig.businessName}
              </span>
            </div>
            <p className="text-neutral-400 mb-6">
              Professional parking lot line painting and pavement marking services
              for commercial properties across Calgary and surrounding areas.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href={`tel:${siteConfig.phoneClean}`}
                className="flex items-center gap-2 text-white hover:text-primary-400 transition-colors"
                data-gtm-event="click-to-call"
                data-gtm-location="footer"
              >
                <Phone className="w-4 h-4 text-primary-500" />
                {siteConfig.phone}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 text-white hover:text-primary-400 transition-colors"
              >
                <Mail className="w-4 h-4 text-primary-500" />
                {siteConfig.email}
              </a>
              <div className="flex items-center gap-2 text-neutral-400">
                <MapPin className="w-4 h-4 text-primary-500" />
                {siteConfig.address.city}, {siteConfig.address.province}
              </div>
              <div className="flex items-center gap-2 text-neutral-400">
                <Clock className="w-4 h-4 text-primary-500" />
                {siteConfig.hours}
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Our Services</h3>
            <ul className="flex flex-col gap-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.id}`}
                    className="text-neutral-400 hover:text-primary-400 transition-colors"
                  >
                    {service.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="text-primary-400 hover:text-primary-300 font-medium transition-colors"
                >
                  View All Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Service Areas</h3>
            <ul className="flex flex-col gap-3">
              {locations.map((location) => (
                <li key={location.id}>
                  <Link
                    href={`/${location.id}`}
                    className="text-neutral-400 hover:text-primary-400 transition-colors"
                  >
                    {location.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  href="/pricing"
                  className="text-neutral-400 hover:text-primary-400 transition-colors"
                >
                  Pricing Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-neutral-400 hover:text-primary-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="text-neutral-400 hover:text-primary-400 transition-colors"
                >
                  Project Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/industries"
                  className="text-neutral-400 hover:text-primary-400 transition-colors"
                >
                  Industries We Serve
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-neutral-400 hover:text-primary-400 transition-colors"
                >
                  Get a Free Quote
                </Link>
              </li>
            </ul>
            <div className="mt-8 p-4 bg-neutral-800 rounded-xl">
              <p className="text-sm text-neutral-300 font-medium mb-2">
                {siteConfig.insuredText}
              </p>
              <p className="text-xs text-neutral-500">
                {siteConfig.yearsInBusiness} years serving Calgary
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-800">
        <div className="container-custom py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-500 text-sm text-center md:text-left">
            © {currentYear} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <Link
              href="/privacy"
              className="text-neutral-500 hover:text-neutral-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-neutral-500 hover:text-neutral-300 transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
