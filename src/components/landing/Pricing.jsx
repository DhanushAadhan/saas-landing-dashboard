import { useNavigate } from "react-router-dom"

function Pricing() {

  const navigate = useNavigate()

  // pricingPlans is an array of objects
  // each object is one pricing card

  const pricingPlans = [
    {
      id: 1,
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for individuals and small projects just getting started.",
      features: [
        "Up to 3 team members",
        "Basic analytics dashboard",
        "1,000 customers tracked",
        "Email support",
        "7 day data history",
      ],

      notIncluded: [
        "Advanced analytics",
        "Priority support",
        "Custom integrations",
      ],
      buttonText: "Get Started Free",
      popular: false,
      buttonStyle: "btn-secondary",
    },
    {
      id: 2,
      name: "Pro",
      price: "$29",
      period: "per month",
      description: "For growing teams that need more power and flexibility.",
      features: [
        "Up to 20 team members",
        "Advanced analytics",
        "50,000 customers tracked",
        "Priority email support",
        "90 day data history",
        "Custom integrations",
        "Export to CSV",
      ],
      notIncluded: [
        "Dedicated account manager",
      ],
      buttonText: "Start Pro Trial",
      popular: true,
      buttonStyle: "btn-primary",
    },
    {
      id: 3,
      name: "Enterprise",
      price: "$99",
      period: "per month",
      description: "For large teams that need advanced security and support.",
      features: [
        "Unlimited team members",
        "Full analytics suite",
        "Unlimited customers",
        "24/7 phone support",
        "Unlimited data history",
        "Custom integrations",
        "Export to CSV and PDF",
        "Dedicated account manager",
      ],
      notIncluded: [],
      buttonText: "Contact Sales",
      popular: false,
      buttonStyle: "btn-secondary",
    },
  ]

  return (
    // id="pricing" - navbar pricing link scrolls to this section
    <section id="pricing" className="section-padding bg-gray-50">

      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADER */}

        <div className="text-center mb-16">
          <span className="text-brand-600 font-semibold text-sm uppercase tracking-wider">
            Pricing
          </span>
          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Start free and scale as you grow. No hidden fees, no surprises.
            Cancel anytime.
          </p>
        </div>

        {/* PRICING CARDS GRID */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`card relative ${
                plan.popular
                  ? "ring-2 ring-brand-600 shadow-xl"
                  : "hover:shadow-md"
              } transition-all duration-300`}
            >

              {/* POPULAR BADGE */}

              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-brand-600 text-white text-xs font-bold px-4 py-1.5 rounded-full whitespace-nowrap">
                    Most Popular
                  </span>
                </div>
              )}

              {/* PLAN NAME */}

              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900">
                  {plan.name}
                </h3>
                <p className="text-gray-500 text-sm mt-1">
                  {plan.description}
                </p>
              </div>

              {/* PRICE */}

              <div className="flex items-end gap-1 mb-6">

                <span className="text-5xl font-extrabold text-gray-900">
                  {plan.price}
                </span>

                <span className="text-gray-400 pb-1">
                  /{plan.period}
                </span>

              </div>

              {/* CTA BUTTON */}

              <button
                onClick={() => navigate("/dashboard")}
                className={`${plan.buttonStyle} w-full justify-center mb-8`}
              >
                {plan.buttonText}
              </button>

              {/* FEATURES LIST */}
              <div className="space-y-3">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">

                    {/* Green checkmark circle */}

                    <div className="flex-shrink-0 w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs font-bold">
                      ✓
                    </div>

                    {/* Feature text */}
                    <span className="text-gray-600 text-sm">{feature}</span>
                  </div>
                ))}

                {/* NOT INCLUDED FEATURES — shown with gray X */}

                {plan.notIncluded.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 opacity-40">
                    <div className="flex-shrink-0 w-5 h-5 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center text-xs font-bold">
                      ✕
                    </div>
                    <span className="text-gray-400 text-sm line-through">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          ))}

        </div>

        {/* BOTTOM TRUST TEXT */}
        <p className="text-center text-gray-400 text-sm mt-12">
          All plans include a 14-day free trial. No credit card required.
        </p>

      </div>
    </section>
  )
}

export default Pricing;