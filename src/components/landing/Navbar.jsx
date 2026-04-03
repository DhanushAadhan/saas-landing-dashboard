import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Navbar() {
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Testimonials", href: "#testimonials" },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
            <div className="bg-brand-600 text-white w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm">
              S
            </div>
            <span className="font-bold text-xl text-gray-900">SwiftSaaS</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-gray-600 hover:text-brand-600 transition-colors duration-200 font-medium text-sm">
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button onClick={() => navigate("/dashboard")} className="text-gray-600 hover:text-brand-600 font-medium text-sm transition-colors duration-200">
              Log in
            </button>
            <button onClick={() => navigate("/dashboard")} className="btn-primary text-sm py-2">
              Get Started Free
            </button>
          </div>

          <button className="md:hidden text-gray-600 hover:text-gray-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? (
              <span className="text-2xl font-bold">x</span>
            ) : (
              <div className="flex flex-col gap-1.5">
                <div className="w-6 h-0.5 bg-gray-600"></div>
                <div className="w-6 h-0.5 bg-gray-600"></div>
                <div className="w-6 h-0.5 bg-gray-600"></div>
              </div>
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4">
          <div className="flex flex-col gap-4 mb-4">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-gray-600 hover:text-brand-600 font-medium transition-colors duration-200">
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <button onClick={() => navigate("/dashboard")} className="btn-secondary w-full justify-center">
              Log in
            </button>
            <button onClick={() => navigate("/dashboard")} className="btn-primary w-full justify-center">
              Get Started Free
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar;