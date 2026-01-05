"use client";

import { Phone, FileText } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/lib/config";

export default function MobileCTABar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white border-t border-neutral-200 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
      <div className="grid grid-cols-2 divide-x divide-neutral-200">
        <a
          href={`tel:${siteConfig.phoneClean}`}
          className="flex items-center justify-center gap-2 py-4 text-neutral-900 font-semibold hover:bg-neutral-50 active:bg-neutral-100 transition-colors"
          data-gtm-event="click-to-call"
          data-gtm-location="mobile-cta-bar"
        >
          <Phone className="w-5 h-5 text-primary-500" />
          <span>Call Now</span>
        </a>
        <Link
          href="/contact"
          className="flex items-center justify-center gap-2 py-4 bg-primary-500 text-white font-semibold hover:bg-primary-600 active:bg-primary-700 transition-colors"
        >
          <FileText className="w-5 h-5" />
          <span>Free Quote</span>
        </Link>
      </div>
    </div>
  );
}
