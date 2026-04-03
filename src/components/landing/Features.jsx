




function Features() {
  const featuresData = [
    {
      id: 1,
      icon: "📊",
      title: "Powerful Analytics",
      description:
        "Get deep insights into your revenue, user growth, and churn rate with beautiful real-time charts and reports.",
      color: "bg-blue-50 text-blue-600",
    },
    {
      id: 2,
      icon: "👥",
      title: "Customer Management",
      description:
        "Manage all your customers in one place. Track plans, payments, and activity with a clean searchable table.",
      color: "bg-purple-50 text-purple-600",
    },
    {
      id: 3,
      icon: "💰",
      title: "Revenue Tracking",
      description:
        "Monitor your MRR, ARR, and payment history. Know exactly where your money is coming from at all times.",
      color: "bg-green-50 text-green-600",
    },
    {
      id: 4,
      icon: "🔔",
      title: "Smart Notifications",
      description:
        "Get instant alerts when a customer upgrades, cancels, or makes a payment so you never miss a beat.",
      color: "bg-yellow-50 text-yellow-600",
    },
    {
      id: 5,
      icon: "🔒",
      title: "Enterprise Security",
      description:
        "Bank-grade encryption and role-based access control keeps your data safe and your team in control.",
      color: "bg-red-50 text-red-600",
    },
    {
      id: 6,
      icon: "⚡",
      title: "Lightning Fast",
      description:
        "Built with performance in mind. Pages load in milliseconds so your team can move at the speed of business.",
      color: "bg-orange-50 text-orange-600",
    },
  ]

  return (
    // id="features" - this is what the navbar link scrolls to

    <section id="features" className="section-padding bg-white">

      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADER */}
  
        <div className="text-center mb-16">
          <span className="text-brand-600 font-semibold text-sm uppercase tracking-wider">
            Features
          </span>

          {/* Main heading */}

          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            Everything you need to scale
          </h2>

          {/* Subtitle */}

          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            SwiftSaaS gives you all the tools you need to understand
            your customers and grow your business faster.
          </p>
        </div>

        {/* FEATURES GRID */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData.map((feature) => (
            <div
              key={feature.id}
              className="card group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              {/* ICON */}
              <div className={`${feature.color} w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4`}>
                {feature.icon}
              </div>

              {/* TITLE */}
   
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-brand-600 transition-colors duration-200">
                {feature.title}
              </h3>

              {/* DESCRIPTION */}

              <p className="text-gray-500 text-sm leading-relaxed">
                {feature.description}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Features;