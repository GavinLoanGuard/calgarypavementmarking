import { processSteps } from "@/lib/config";

export default function ProcessSection() {
  return (
    <section className="section-padding bg-neutral-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-4">
            How It Works
          </h2>
          <p className="text-lg text-white/70">
            From quote to completed project in four simple steps
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <div key={step.step} className="relative">
              {/* Connector Line (desktop) */}
              {index < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary-500/50 to-transparent z-0" />
              )}

              {/* Step Card */}
              <div className="relative z-10 text-center">
                {/* Step Number */}
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-xl shadow-primary-500/25">
                  <span className="text-4xl font-heading font-bold text-white">
                    {step.step}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-heading font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-white/60">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
