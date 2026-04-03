import { useNavigate } from "react-router-dom"

function Footer() {

  const navigate = useNavigate()

  return (
    <footer className="bg-gray-900 text-white">

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* COLUMN 1 — Brand */}
          <div className="md:col-span-1">
            <div
              className="flex items-center gap-2 cursor-pointer mb-4"
              onClick={() => navigate("/")}
            >
              <div className="bg-brand-600 text-white w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm">
                S
              </div>
              <span className="font-bold text-xl">SwiftSaaS</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              The all-in-one analytics and customer management platform
              for modern SaaS businesses.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 bg-gray-800 hover:bg-brand-600 rounded-lg flex items-center justify-center text-sm transition-colors duration-200">𝕏</a>
              <a href="#" className="w-8 h-8 bg-gray-800 hover:bg-brand-600 rounded-lg flex items-center justify-center text-sm transition-colors duration-200">in</a>
              <a href="#" className="w-8 h-8 bg-gray-800 hover:bg-brand-600 rounded-lg flex items-center justify-center text-sm transition-colors duration-200">f</a>
              <a href="#" className="w-8 h-8 bg-gray-800 hover:bg-brand-600 rounded-lg flex items-center justify-center text-sm transition-colors duration-200">gh</a>
            </div>
          </div>

          {/* COLUMN 2 — Product */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">
              Product
            </h4>
            <ul className="space-y-3">
              <li><a href="#features" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Features</a></li>
              <li><a href="#pricing" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Pricing</a></li>
              <li><a href="/dashboard" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Dashboard</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Changelog</a></li>
            </ul>
          </div>

          {/* COLUMN 3 — Company */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">About</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Contact</a></li>
            </ul>
          </div>

          {/* COLUMN 4 — Legal */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Cookie Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">GDPR</a></li>
            </ul>
          </div>

        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 SwiftSaaS. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Privacy</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Terms</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Cookies</a>
            </div>
          </div>
        </div>
      </div>

    </footer>
  )
}

export default Footer;