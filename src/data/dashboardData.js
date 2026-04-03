// This file contains all the dummy data for our dashboard


// ─── REVENUE DATA ─────────────────────────────────────────────
// This data is used in the Overview and Analytics pages

export const revenueData = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 18000 },
  { month: "Mar", revenue: 15000 },
  { month: "Apr", revenue: 22000 },
  { month: "May", revenue: 28000 },
  { month: "Jun", revenue: 25000 },
  { month: "Jul", revenue: 32000 },
  { month: "Aug", revenue: 38000 },
  { month: "Sep", revenue: 35000 },
  { month: "Oct", revenue: 42000 },
  { month: "Nov", revenue: 48000 },
  { month: "Dec", revenue: 55000 },
];

// ─── USER GROWTH DATA ──────────────────────────────────────────
// Used in the Analytics page for the user growth line chart

export const userGrowthData = [
  { month: "Jan", users: 120 },
  { month: "Feb", users: 250 },
  { month: "Mar", users: 380 },
  { month: "Apr", users: 520 },
  { month: "May", users: 710 },
  { month: "Jun", users: 890 },
  { month: "Jul", users: 1100 },
  { month: "Aug", users: 1350 },
  { month: "Sep", users: 1600 },
  { month: "Oct", users: 1900 },
  { month: "Nov", users: 2250 },
  { month: "Dec", users: 2800 },
];

// ─── TRAFFIC SOURCE DATA ───────────────────────────────────────
// Used in the Analytics page for the pie chart

export const trafficData = [
  { name: "Organic Search", value: 40 },
  { name: "Direct", value: 25 },
  { name: "Social Media", value: 20 },
  { name: "Referral", value: 15 },
];

// ─── PLAN DISTRIBUTION DATA ────────────────────────────────────
// Used in Analytics page

export const planData = [
  { name: "Free", value: 45 },
  { name: "Pro", value: 35 },
  { name: "Enterprise", value: 20 },
];

// ─── STATS DATA ────────────────────────────────────────────────
// Used in the Overview page for the top stat cards

export const statsData = [
  {
    id: 1,
    title: "Total Revenue",
    value: "$370,000",
    change: "+12.5%",
    positive: true,
    icon: "💰",
    description: "vs last month"
  },
  {
    id: 2,
    title: "Active Users",
    value: "2,800",
    change: "+8.2%",
    positive: true,
    icon: "👥",
    description: "vs last month"
  },
  {
    id: 3,
    title: "New Signups",
    value: "486",
    change: "+24.1%",
    positive: true,
    icon: "✨",
    description: "vs last month"
  },
  {
    id: 4,
    title: "Churn Rate",
    value: "2.4%",
    change: "-0.8%",
    positive: true,
    icon: "📉",
    description: "vs last month"
  },
];

// ─── CUSTOMERS DATA ────────────────────────────────────────────
// Used in the Customers page for the customer table

export const customersData = [
  {
    id: 1,
    name: "Arjun Sharma",
    email: "arjun@techcorp.com",
    company: "TechCorp India",
    plan: "Enterprise",
    status: "Active",
    revenue: "$1,200",
    joined: "2023-01-15",
  },
  {
    id: 2,
    name: "Priya Nair",
    email: "priya@designstudio.com",
    company: "Design Studio",
    plan: "Pro",
    status: "Active",
    revenue: "$299",
    joined: "2023-03-22",
  },
  {
    id: 3,
    name: "Karthik Rajan",
    email: "karthik@startupx.com",
    company: "StartupX",
    plan: "Pro",
    status: "Active",
    revenue: "$299",
    joined: "2023-05-10",
  },
  {
    id: 4,
    name: "Sneha Menon",
    email: "sneha@freelance.com",
    company: "Freelance",
    plan: "Free",
    status: "Active",
    revenue: "$0",
    joined: "2023-06-18",
  },
  {
    id: 5,
    name: "Vikram Patel",
    email: "vikram@enterprise.com",
    company: "Enterprise Co",
    plan: "Enterprise",
    status: "Inactive",
    revenue: "$1,200",
    joined: "2022-11-05",
  },
  {
    id: 6,
    name: "Deepa Krishnan",
    email: "deepa@agency.com",
    company: "Creative Agency",
    plan: "Pro",
    status: "Active",
    revenue: "$299",
    joined: "2023-07-30",
  },
  {
    id: 7,
    name: "Rahul Verma",
    email: "rahul@saasco.com",
    company: "SaaS Co",
    plan: "Enterprise",
    status: "Active",
    revenue: "$1,200",
    joined: "2023-02-14",
  },
  {
    id: 8,
    name: "Ananya Iyer",
    email: "ananya@startup.com",
    company: "Startup Hub",
    plan: "Free",
    status: "Active",
    revenue: "$0",
    joined: "2023-09-01",
  },
];

// ─── RECENT ACTIVITY DATA ──────────────────────────────────────
// Used in Overview page to show recent events

export const recentActivity = [
  {
    id: 1,
    user: "Arjun Sharma",
    action: "Upgraded to Enterprise plan",
    time: "2 minutes ago",
    type: "upgrade",
  },
  {
    id: 2,
    user: "Priya Nair",
    action: "New signup — Pro plan",
    time: "15 minutes ago",
    type: "signup",
  },
  {
    id: 3,
    user: "Karthik Rajan",
    action: "Payment of $299 received",
    time: "1 hour ago",
    type: "payment",
  },
  {
    id: 4,
    user: "Sneha Menon",
    action: "Signed up for Free plan",
    time: "3 hours ago",
    type: "signup",
  },
  {
    id: 5,
    user: "Vikram Patel",
    action: "Cancelled subscription",
    time: "5 hours ago",
    type: "cancel",
  },
];