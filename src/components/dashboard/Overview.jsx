import { useContext } from "react"
import {
  statsData,
  revenueData,
  recentActivity
} from "../../data/dashboardData"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts"

function Overview() {

  // ─── ACTIVITY ICON HELPER ──────────────────────────────────

  const getActivityIcon = (type) => {
    // switch statement checks the type value

    switch (type) {
      case "upgrade":  return { icon: "⬆️", bg: "bg-green-100" }
      case "signup":   return { icon: "✨", bg: "bg-blue-100" }
      case "payment":  return { icon: "💰", bg: "bg-purple-100" }
      case "cancel":   return { icon: "❌", bg: "bg-red-100" }
      default:         return { icon: "📋", bg: "bg-gray-100" }
    }
  }

  return (
    <div className="max-w-7xl mx-auto">

      {/* PAGE HEADER */}

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">
          Good morning, Dhanush! 👋
        </h2>
        <p className="text-gray-500 mt-1">
          Here is what is happening with your business today.
        </p>
      </div>

      {/* STAT CARDS */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

 
        {statsData.map((stat) => (
          <div key={stat.id} className="card">

            <div className="flex items-center justify-between mb-4">
              <div className="bg-brand-50 w-10 h-10 rounded-xl flex items-center justify-center text-xl">
                {stat.icon}
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                stat.positive
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}>
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-extrabold text-gray-900">
              {stat.value}
            </p>
            <p className="text-sm font-medium text-gray-600 mt-1">
              {stat.title}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              {stat.description}
            </p>

          </div>
        ))}
      </div>

      {/* CHARTS AND ACTIVITY ROW */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* REVENUE BAR CHART */}

        <div className="card lg:col-span-2">

          {/* Chart header */}

          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                Revenue Overview
              </h3>
              <p className="text-sm text-gray-400 mt-0.5">
                Monthly revenue for 2024
              </p>
            </div>
            {/* Total revenue badge */}

            <div className="bg-green-50 text-green-700 px-3 py-1 rounded-lg text-sm font-bold">
              $370k total
            </div>
          </div>

          {/* ResponsiveContainer - makes chart fill parent div */}

          <ResponsiveContainer width="100%" height={280}>
            <BarChart
              data={revenueData}
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `$${value / 1000}k`}
              />

              <Tooltip
                formatter={(value) => [`$${value.toLocaleString()}`, "Revenue"]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "none",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
                }}
              />
              <Bar
                dataKey="revenue"
                fill="#2563eb"
                radius={[6, 6, 0, 0]}
              />

            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* RECENT ACTIVITY FEED */}

        <div className="card lg:col-span-1">

          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900">
              Recent Activity
            </h3>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-gray-400">Live</span>
            </div>
          </div>

          {/* Activity list */}

          <div className="space-y-4">
            {recentActivity.map((activity) => {

              const { icon, bg } = getActivityIcon(activity.type)

              return (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className={`${bg} w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0`}>
                    {icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">
                      {activity.user}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {activity.action}
                    </p>
                  </div>

                  {/* Time ago */}

                  <span className="text-xs text-gray-400 flex-shrink-0">
                    {activity.time}
                  </span>

                </div>
              )
            })}
          </div>

        </div>
      </div>
    </div>
  )
}

export default Overview;