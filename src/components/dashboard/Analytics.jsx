import {
  revenueData,
  userGrowthData,
  trafficData,
  planData
} from "../../data/dashboardData"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts"

function Analytics() {

  // Colors for the pie charts
  // each index matches one slice of the pie

  const TRAFFIC_COLORS = ["#2563eb", "#7c3aed", "#059669", "#d97706"]
  const PLAN_COLORS = ["#9ca3af", "#2563eb", "#7c3aed"]

  return (
    <div className="max-w-7xl mx-auto">

      {/* PAGE HEADER */}

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Analytics</h2>
        <p className="text-gray-500 mt-1">
          Deep dive into your growth metrics and traffic sources.
        </p>
      </div>

      {/* TOP SUMMARY CARDS */}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">

        {/* Each summary card has a title, value and description */}

        {[
          {
            title: "Total Revenue",
            value: "$370,000",
            desc: "across all 12 months",
            color: "text-brand-600",
            bg: "bg-brand-50"
          },
          {
            title: "Total Users",
            value: "2,800",
            desc: "by end of December",
            color: "text-purple-600",
            bg: "bg-purple-50"
          },
          {
            title: "Avg Monthly Growth",
            value: "+18.4%",
            desc: "user growth rate",
            color: "text-green-600",
            bg: "bg-green-50"
          },
        ].map((card, i) => (
          <div key={i} className="card">
            <div className={`${card.bg} ${card.color} text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-lg inline-block mb-3`}>
              {card.title}
            </div>
            <p className={`text-3xl font-extrabold ${card.color}`}>
              {card.value}
            </p>
            <p className="text-gray-400 text-sm mt-1">{card.desc}</p>
          </div>
        ))}
      </div>

      {/* REVENUE AND USER GROWTH CHARTS */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

        {/* REVENUE BAR CHART */}

        <div className="card">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">
              Monthly Revenue
            </h3>
            <p className="text-sm text-gray-400 mt-0.5">
              Revenue breakdown by month
            </p>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart
              data={revenueData}
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${v / 1000}k`}
              />
              <Tooltip
                formatter={(value) => [`$${value.toLocaleString()}`, "Revenue"]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "none",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
                }}
              />
              <Bar dataKey="revenue" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* USER GROWTH LINE CHART */}

        <div className="card">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">
              User Growth
            </h3>
            <p className="text-sm text-gray-400 mt-0.5">
              Cumulative users over the year
            </p>
          </div>
          <ResponsiveContainer width="100%" height={250}>

            {/* LineChart → used for showing trends over time */}

            <LineChart
              data={userGrowthData}
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(value) => [value.toLocaleString(), "Users"]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "none",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
                }}
              />

              {/* Line → the actual line on the chart */}
              {/* type="monotone" → smooth curved line */}
              {/* stroke → line color */}
              {/* strokeWidth → line thickness */}
              {/* dot={false} → no dots at each data point */}
              {/* activeDot → dot that shows on hover */}

              <Line
                type="monotone"
                dataKey="users"
                stroke="#7c3aed"
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6, fill: "#7c3aed" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* PIE CHARTS ROW */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* TRAFFIC SOURCE PIE CHART */}

        <div className="card">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">
              Traffic Sources
            </h3>
            <p className="text-sm text-gray-400 mt-0.5">
              Where your visitors come from
            </p>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={trafficData}
                cx="50%"
                cy="50%"

                // innerRadius - makes it a donut chart
 
                innerRadius={60}
                outerRadius={100}
                paddingAngle={4}
                dataKey="value"
              >
                {trafficData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={TRAFFIC_COLORS[index % TRAFFIC_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [`${value}%`, "Share"]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "none",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* PLAN DISTRIBUTION PIE CHART */}

        <div className="card">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">
              Plan Distribution
            </h3>
            <p className="text-sm text-gray-400 mt-0.5">
              Customers by pricing plan
            </p>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={planData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={4}
                dataKey="value"
                // label renders percentage text on each slice
                label={({ name, value }) => `${name} ${value}%`}
              >
                {planData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={PLAN_COLORS[index % PLAN_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [`${value}%`, "Share"]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "none",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  )
}

export default Analytics;