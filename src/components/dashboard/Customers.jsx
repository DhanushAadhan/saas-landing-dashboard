import { useState } from "react"
import { customersData } from "../../data/dashboardData"

function Customers() {

  // searchQuery → stores what user types in search box
  const [searchQuery, setSearchQuery] = useState("")

  // selectedPlan → stores which plan filter is selected
  const [selectedPlan, setSelectedPlan] = useState("All")

  // selectedStatus → stores which status filter is selected
  const [selectedStatus, setSelectedStatus] = useState("All")

  // ─── FILTER CUSTOMERS ──────────────────────────────────────

  const filteredCustomers = customersData.filter((customer) => {

    // CHECK 1 → does name or email include search query
    // toLowerCase makes it case insensitive
    const matchesSearch =
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase())

    // CHECK 2 → does plan match selected plan filter
    const matchesPlan =
      selectedPlan === "All" || customer.plan === selectedPlan

    // CHECK 3 → does status match selected status filter
    const matchesStatus =
      selectedStatus === "All" || customer.status === selectedStatus

    // customer shows only if ALL 3 checks pass
    return matchesSearch && matchesPlan && matchesStatus
  })

  // ─── PLAN BADGE STYLE HELPER ───────────────────────────────

  const getPlanStyle = (plan) => {
    switch (plan) {
      case "Enterprise": return "bg-purple-100 text-purple-700"
      case "Pro":        return "bg-blue-100 text-blue-700"
      case "Free":       return "bg-gray-100 text-gray-600"
      default:           return "bg-gray-100 text-gray-600"
    }
  }

  return (
    <div className="max-w-7xl mx-auto">

      {/* PAGE HEADER */}

      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Customers</h2>
          {/* Shows how many customers match current filter */}
          <p className="text-gray-500 mt-1">
            Showing {filteredCustomers.length} of {customersData.length} customers
          </p>
        </div>

        {/* in a real app this would download a CSV file */}
        <button className="btn-primary text-sm py-2">
          Export CSV
        </button>
      </div>

      {/* SUMMARY CARDS */}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        {[
          {
            label: "Total Customers",
            value: customersData.length,
            color: "text-brand-600",
            bg: "bg-brand-50"
          },
          {
            label: "Active Customers",
            value: customersData.filter((c) => c.status === "Active").length,
            color: "text-green-600",
            bg: "bg-green-50"
          },
          {
            label: "Paying Customers",
            value: customersData.filter((c) => c.plan !== "Free").length,
            color: "text-purple-600",
            bg: "bg-purple-50"
          },
        ].map((card, i) => (
          <div key={i} className="card flex items-center gap-4">
            <div className={`${card.bg} ${card.color} w-12 h-12 rounded-xl flex items-center justify-center text-2xl font-extrabold flex-shrink-0`}>
              {card.value}
            </div>
            <p className="font-semibold text-gray-700">{card.label}</p>
          </div>
        ))}
      </div>

      {/* SEARCH AND FILTER BAR */}

      <div className="flex flex-col sm:flex-row gap-4 mb-6">

        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-300 bg-white shadow-sm"
        />

        {/* Plan filter dropdown */}

        <select
          value={selectedPlan}
          onChange={(e) => setSelectedPlan(e.target.value)}
          className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-300 bg-white shadow-sm"
        >
          <option value="All">All Plans</option>
          <option value="Free">Free</option>
          <option value="Pro">Pro</option>
          <option value="Enterprise">Enterprise</option>
        </select>

        {/* Status filter dropdown */}

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-300 bg-white shadow-sm"
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* CUSTOMERS TABLE */}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">

            {/* TABLE HEADER */}

            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                {["Customer", "Company", "Plan", "Revenue", "Status", "Joined"].map((heading) => (
                  <th
                    key={heading}
                    className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            {/* TABLE BODY */}

            <tbody>
              {filteredCustomers.length === 0 ? (

                <tr>
                  <td colSpan={6} className="px-6 py-16 text-center">
                    <div className="text-4xl mb-3">🔍</div>
                    <p className="text-gray-400 font-medium">
                      No customers found
                    </p>
                    <p className="text-gray-400 text-sm mt-1">
                      Try adjusting your search or filters
                    </p>
                  </td>
                </tr>

              ) : (
                filteredCustomers.map((customer) => (
                  <tr
                    key={customer.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-150"
                  >

                    {/* CUSTOMER NAME + EMAIL */}

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-brand-100 text-brand-700 w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                          {customer.name[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">
                            {customer.name}
                          </p>
                          <p className="text-gray-400 text-xs">
                            {customer.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* COMPANY */}

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {customer.company}
                    </td>

                    {/* PLAN BADGE */}

                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPlanStyle(customer.plan)}`}>
                        {customer.plan}
                      </span>
                    </td>

                    {/* REVENUE */}

                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                      {customer.revenue}
                    </td>

                    {/* STATUS BADGE */}

                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        customer.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}>
                        {customer.status}
                      </span>
                    </td>

                    {/* JOIN DATE */}

                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(customer.joined).toLocaleDateString("en-IN")}
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Customers