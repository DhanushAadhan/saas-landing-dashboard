import { useNavigate } from "react-router-dom"

function Hero() {

  const navigate = useNavigate()

  return (

    <section className="section-padding bg-gradient-to-b from-blue-50 to-white">
      
      <div className="max-w-4xl mx-auto text-center">

        {/* BADGE */}

        <div className="inline-flex items-center gap-2 bg-brand-50 text-brand-600 rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
          <span>🚀</span>
          <span>Now in Public Beta — Free to get started</span>
        </div>

        {/* MAIN HEADING */}

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight text-gray-900 mb-6">
          Grow your SaaS
          <span className="block text-brand-600">
            10x faster
          </span>
        </h1>

        {/* SUBTITLE */}

        <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed mb-10">
          SwiftSaaS gives you powerful analytics, customer management,
          and revenue tracking — all in one beautiful dashboard.
          Start free, scale as you grow.
        </p>

        {/* CTA BUTTONS */}

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">

          {/* PRIMARY BUTTON */}
          <button
            onClick={() => navigate("/dashboard")}
            className="btn-primary text-base px-8 py-4"
          >
            Start for Free
            <span> → </span>
          </button>

          {/* SECONDARY BUTTON */}
          <button
            onClick={() => navigate("/dashboard")}
            className="btn-secondary text-base px-8 py-4"
          >
            <span>▶</span>
            Watch Demo
          </button>
        </div>

        {/* SOCIAL PROOF*/}

        <p className="text-sm text-gray-400 mb-12">
          No credit card required • Free forever plan • Cancel anytime
        </p>

        {/* DASHBOARD PREVIEW IMAGE */}

        <div className="rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
          <div className="bg-gray-100 px-4 py-3 flex items-center gap-2 border-b border-gray-200">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>

            {/* Fake URL bar */}
            <div className="flex-1 mx-4 bg-white rounded-md px-3 py-1 text-xs text-gray-400 border border-gray-200">
              app.swiftsaas.com/dashboard
            </div>
          </div>

          <div className="bg-gray-50 p-6 h-64">

            {/* Fake stat cards row */}

            <div className="grid grid-cols-4 gap-3 mb-4">
  
              {["Revenue", "Users", "Signups", "Churn"].map((label, i) => (
                <div key={i} className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
                  <div className="text-xs text-gray-400 mb-1">{label}</div>
                  <div className="h-5 bg-brand-100 rounded w-3/4"></div>
                </div>
              ))}
            </div>

            {/* Fake chart area */}

            <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm h-28 flex items-end gap-2">
              {[40, 65, 50, 80, 60, 90, 70, 85, 75, 95, 80, 100].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 bg-brand-200 rounded-t"
                  style={{ height: `${h}%` }}
                ></div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero;