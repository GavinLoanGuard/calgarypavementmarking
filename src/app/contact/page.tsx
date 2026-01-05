import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { BreadcrumbSchema } from "@/components/layout/Schema";
import QuoteForm from "@/components/forms/QuoteForm";

export const metadata: Metadata = {
  title: "Get a Free Quote | Contact Us",
  description:
    "Request a free parking lot line painting quote. We respond within 24 hours. Serving Calgary, Airdrie, Okotoks, Cochrane, and Chestermere.",
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Contact", url: `${siteConfig.url}/contact` },
        ]}
      />

      {/* Hero */}
      <section className="bg-neutral-900 py-16 lg:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Get a Free Quote
            </h1>
            <p className="text-xl text-white/70">
              Fill out the form below or give us a call. We respond to all 
              inquiries within 24 hours—often the same day.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-heading font-bold text-neutral-900 mb-8">
                Contact Information
              </h2>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900 mb-1">Phone</p>
                    <a
                      href={`tel:${siteConfig.phoneClean}`}
                      className="text-primary-600 hover:text-primary-700 text-lg font-medium"
                      data-gtm-event="click-to-call"
                      data-gtm-location="contact-page"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900 mb-1">Email</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-primary-600 hover:text-primary-700"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900 mb-1">Hours</p>
                    <p className="text-neutral-600">{siteConfig.hours}</p>
                    <p className="text-sm text-neutral-500 mt-1">
                      Evening/weekend work available
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900 mb-1">
                      Service Area
                    </p>
                    <p className="text-neutral-600">
                      {siteConfig.serviceAreas.join(", ")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Tips */}
              <div className="mt-10 p-6 bg-white rounded-xl border border-neutral-200">
                <h3 className="font-heading font-bold text-neutral-900 mb-4">
                  For Fastest Quotes
                </h3>
                <ul className="space-y-2 text-sm text-neutral-600">
                  <li>• Include photos of your parking lot</li>
                  <li>• Mention approximate stall count</li>
                  <li>• Note any specific requirements</li>
                  <li>• Include preferred timing</li>
                </ul>
              </div>

              {/* Trust Badge */}
              <div className="mt-6 p-4 bg-neutral-900 rounded-xl text-white text-center">
                <p className="font-semibold">{siteConfig.insuredText}</p>
                <p className="text-sm text-neutral-400 mt-1">
                  Certificate available upon request
                </p>
              </div>
            </div>

            {/* Quote Form */}
            <div className="lg:col-span-2">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
