"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, ArrowRight, Info } from "lucide-react";
import { stallRanges } from "@/lib/config";

interface EstimateRange {
  low: number;
  high: number;
}

export default function PriceEstimator() {
  const [stallRange, setStallRange] = useState("");
  const [fireLaneFeet, setFireLaneFeet] = useState("");
  const [stencilCount, setStencilCount] = useState("");
  const [estimate, setEstimate] = useState<EstimateRange | null>(null);
  const [calculated, setCalculated] = useState(false);

  const calculateEstimate = () => {
    if (!stallRange) return;

    const range = stallRanges.find((r) => r.value === stallRange);
    if (!range) return;

    // Base pricing: $15-25 per stall for basic striping
    const avgStalls = (range.min + range.max) / 2;
    let lowEstimate = avgStalls * 15;
    let highEstimate = avgStalls * 25;

    // Fire lane: $2-4 per linear foot
    const fireLane = parseInt(fireLaneFeet) || 0;
    lowEstimate += fireLane * 2;
    highEstimate += fireLane * 4;

    // Stencils: $25-50 each
    const stencils = parseInt(stencilCount) || 0;
    lowEstimate += stencils * 25;
    highEstimate += stencils * 50;

    // Minimum charge
    lowEstimate = Math.max(lowEstimate, 350);
    highEstimate = Math.max(highEstimate, 500);

    // Round to nearest 50
    lowEstimate = Math.round(lowEstimate / 50) * 50;
    highEstimate = Math.round(highEstimate / 50) * 50;

    setEstimate({ low: lowEstimate, high: highEstimate });
    setCalculated(true);
  };

  const reset = () => {
    setStallRange("");
    setFireLaneFeet("");
    setStencilCount("");
    setEstimate(null);
    setCalculated(false);
  };

  return (
    <section className="section-padding bg-gradient-to-br from-accent-900 to-accent-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-6">
              <Calculator className="w-5 h-5 text-primary-400" />
              <span className="text-white/80 text-sm font-medium">
                Quick Price Estimator
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-4">
              Get a Price Range Today
            </h2>
            <p className="text-lg text-white/70">
              Answer a few questions for a ballpark estimate. No commitment required.
            </p>
          </div>

          {/* Estimator Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10">
            {!calculated ? (
              <>
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  {/* Stall Count */}
                  <div>
                    <label
                      htmlFor="stall-range"
                      className="block text-sm font-semibold text-neutral-900 mb-2"
                    >
                      Number of Parking Stalls *
                    </label>
                    <select
                      id="stall-range"
                      value={stallRange}
                      onChange={(e) => setStallRange(e.target.value)}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-neutral-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    >
                      <option value="">Select range</option>
                      {stallRanges.map((range) => (
                        <option key={range.value} value={range.value}>
                          {range.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Fire Lane */}
                  <div>
                    <label
                      htmlFor="fire-lane"
                      className="block text-sm font-semibold text-neutral-900 mb-2"
                    >
                      Fire Lane (linear feet)
                    </label>
                    <input
                      type="number"
                      id="fire-lane"
                      value={fireLaneFeet}
                      onChange={(e) => setFireLaneFeet(e.target.value)}
                      placeholder="e.g., 200"
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-neutral-900 placeholder:text-neutral-400"
                      min="0"
                    />
                  </div>

                  {/* Stencils */}
                  <div>
                    <label
                      htmlFor="stencils"
                      className="block text-sm font-semibold text-neutral-900 mb-2"
                    >
                      Stencils (arrows, symbols)
                    </label>
                    <input
                      type="number"
                      id="stencils"
                      value={stencilCount}
                      onChange={(e) => setStencilCount(e.target.value)}
                      placeholder="e.g., 10"
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-neutral-900 placeholder:text-neutral-400"
                      min="0"
                    />
                  </div>
                </div>

                <button
                  onClick={calculateEstimate}
                  disabled={!stallRange}
                  className="w-full btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Calculate Estimate
                  <ArrowRight className="w-5 h-5" />
                </button>
              </>
            ) : (
              <div className="text-center">
                {/* Estimate Result */}
                <div className="mb-8">
                  <p className="text-sm text-neutral-500 uppercase tracking-wide mb-2">
                    Estimated Range
                  </p>
                  <div className="text-5xl md:text-6xl font-heading font-bold text-neutral-900 mb-2">
                    ${estimate?.low.toLocaleString()} - ${estimate?.high.toLocaleString()}
                  </div>
                  <p className="text-neutral-600">
                    Based on {stallRange} stalls
                    {fireLaneFeet && `, ${fireLaneFeet}ft fire lane`}
                    {stencilCount && `, ${stencilCount} stencils`}
                  </p>
                </div>

                {/* Disclaimer */}
                <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-lg text-left mb-8">
                  <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-800">
                    <strong>Important:</strong> This is a rough estimate only. Final pricing 
                    depends on surface condition, layout complexity, accessibility, and other 
                    factors. We&apos;ll provide an accurate quote after reviewing your property.
                  </p>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/contact" className="btn-primary">
                    Get an Accurate Quote
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <button
                    onClick={reset}
                    className="btn-outline"
                  >
                    Calculate Again
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
