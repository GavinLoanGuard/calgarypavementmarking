"use client";

import { useState, FormEvent } from "react";
import { Send, CheckCircle, Loader2, Upload, X } from "lucide-react";
import { services, stallRanges, siteConfig } from "@/lib/config";

interface FormData {
  name: string;
  company: string;
  phone: string;
  email: string;
  address: string;
  stallCount: string;
  services: string[];
  timing: string;
  notes: string;
}

const timingOptions = [
  "As soon as possible",
  "Within 2 weeks",
  "Within 1 month",
  "Within 2-3 months",
  "Just getting quotes",
];

export default function QuoteForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    company: "",
    phone: "",
    email: "",
    address: "",
    stallCount: "",
    services: [],
    timing: "",
    notes: "",
  });
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleServiceToggle = (serviceId: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(serviceId)
        ? prev.services.filter((s) => s !== serviceId)
        : [...prev.services, serviceId],
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...newFiles].slice(0, 5)); // Max 5 files
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          files: files.map((f) => f.name), // Just send names for now
        }),
      });

      if (!response.ok) throw new Error("Failed to submit");

      // Push GTM event
      if (typeof window !== "undefined") {
        const win = window as Window & { dataLayer?: unknown[] };
        if (win.dataLayer) {
          win.dataLayer.push({
            event: "form_submit",
            form_name: "quote_form",
          });
        }
      }

      setIsSubmitted(true);
    } catch {
      setError("Something went wrong. Please try calling us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
        <div className="w-16 h-16 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-heading font-bold text-neutral-900 mb-4">
          Quote Request Received!
        </h3>
        <p className="text-neutral-600 mb-6">
          Thank you for your interest. We&apos;ll review your request and get back to you
          within 24 hours with a detailed quote.
        </p>
        <p className="text-sm text-neutral-500">
          Need something sooner? Call us at{" "}
          <a
            href={`tel:${siteConfig.phoneClean}`}
            className="text-primary-600 font-semibold hover:underline"
          >
            {siteConfig.phone}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-xl p-8 md:p-10"
    >
      <div className="space-y-6">
        {/* Contact Info */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-neutral-900 mb-2"
            >
              Your Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-neutral-900 placeholder:text-neutral-400"
              placeholder="John Smith"
            />
          </div>
          <div>
            <label
              htmlFor="company"
              className="block text-sm font-semibold text-neutral-900 mb-2"
            >
              Company / Property Name
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-neutral-900 placeholder:text-neutral-400"
              placeholder="ABC Property Management"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-semibold text-neutral-900 mb-2"
            >
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-neutral-900 placeholder:text-neutral-400"
              placeholder="(403) 555-0199"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-neutral-900 mb-2"
            >
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-neutral-900 placeholder:text-neutral-400"
              placeholder="john@example.com"
            />
          </div>
        </div>

        {/* Property Info */}
        <div>
          <label
            htmlFor="address"
            className="block text-sm font-semibold text-neutral-900 mb-2"
          >
            Property Address *
          </label>
          <input
            type="text"
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-neutral-900 placeholder:text-neutral-400"
            placeholder="123 Main Street, Calgary, AB"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="stallCount"
              className="block text-sm font-semibold text-neutral-900 mb-2"
            >
              Approximate Stall Count
            </label>
            <select
              id="stallCount"
              name="stallCount"
              value={formData.stallCount}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-neutral-900"
            >
              <option value="">Select range</option>
              {stallRanges.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="timing"
              className="block text-sm font-semibold text-neutral-900 mb-2"
            >
              Preferred Timing
            </label>
            <select
              id="timing"
              name="timing"
              value={formData.timing}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-neutral-900"
            >
              <option value="">Select timing</option>
              {timingOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Services Needed */}
        <div>
          <label className="block text-sm font-semibold text-neutral-900 mb-3">
            Services Needed (select all that apply)
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {services.map((service) => (
              <label
                key={service.id}
                className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-all ${
                  formData.services.includes(service.id)
                    ? "border-primary-500 bg-primary-50"
                    : "border-neutral-200 hover:border-neutral-300"
                }`}
              >
                <input
                  type="checkbox"
                  checked={formData.services.includes(service.id)}
                  onChange={() => handleServiceToggle(service.id)}
                  className="w-4 h-4 text-primary-500 rounded border-neutral-300 focus:ring-primary-500"
                />
                <span className="text-sm text-neutral-700">{service.shortName}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div>
          <label
            htmlFor="notes"
            className="block text-sm font-semibold text-neutral-900 mb-2"
          >
            Additional Details
          </label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-neutral-900 placeholder:text-neutral-400 resize-none"
            placeholder="Tell us more about your project: current condition, specific requirements, access hours, etc."
          />
        </div>

        {/* File Upload */}
        <div>
          <label className="block text-sm font-semibold text-neutral-900 mb-2">
            Photos (optional, up to 5)
          </label>
          <div className="border-2 border-dashed border-neutral-300 rounded-lg p-6 text-center hover:border-primary-400 transition-colors">
            <input
              type="file"
              id="photos"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="hidden"
            />
            <label
              htmlFor="photos"
              className="cursor-pointer flex flex-col items-center"
            >
              <Upload className="w-8 h-8 text-neutral-400 mb-2" />
              <span className="text-sm text-neutral-600">
                Click to upload photos of your parking lot
              </span>
              <span className="text-xs text-neutral-400 mt-1">
                JPG, PNG up to 10MB each
              </span>
            </label>
          </div>
          {files.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {files.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-3 py-1.5 bg-neutral-100 rounded-lg text-sm"
                >
                  <span className="text-neutral-700 truncate max-w-[150px]">
                    {file.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="text-neutral-400 hover:text-red-500"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full btn-primary text-lg py-4 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Request Free Quote
            </>
          )}
        </button>

        <p className="text-xs text-neutral-500 text-center">
          We&apos;ll respond within 24 hours. Your information is never shared.
        </p>
      </div>
    </form>
  );
}
