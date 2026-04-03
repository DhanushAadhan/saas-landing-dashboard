import { useState } from "react"

function Settings() {

  // profileData stores all the profile form field values
  // this is what shows in the input fields by default
  const [profileData, setProfileData] = useState({
    firstName: "Dhanush",
    lastName: "A",
    email: "dhanush@swiftsaas.com",
    phone: "9876543210",
    company: "SwiftSaaS",
    role: "Admin",
    bio: "Frontend Developer passionate about building great products.",
  })

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    newSignups: true,
    paymentAlerts: true,
    weeklyReport: false,
    marketingEmails: false,
  })

  const [successMessage, setSuccessMessage] = useState("")

  // ─── HANDLE PROFILE INPUT CHANGE ──────────────────────────

  const handleProfileChange = (e) => {
    const { name, value } = e.target
    setProfileData((prev) => ({ ...prev, [name]: value }))
  }

  // ─── HANDLE NOTIFICATION TOGGLE ───────────────────────────

  const handleNotificationToggle = (key) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  // ─── HANDLE SAVE ──────────────────────────────────────────

  const handleSave = () => {
    // in a real app this would send data to a backend API
    // for now we just show a success message
    setSuccessMessage("Settings saved successfully!")

    // hide the message after 3 seconds
    setTimeout(() => setSuccessMessage(""), 3000)
  }

  // ─── TOGGLE COMPONENT ─────────────────────────────────────

  const Toggle = ({ isOn, onToggle }) => (
    <div
      onClick={onToggle}
      className={`w-11 h-6 rounded-full transition-colors duration-300 cursor-pointer flex items-center px-0.5 ${
        isOn ? "bg-brand-600" : "bg-gray-200"
      }`}
    >
      <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-300 ${
        isOn ? "translate-x-5" : "translate-x-0"
      }`} />
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto">

      {/* PAGE HEADER */}

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
        <p className="text-gray-500 mt-1">
          Manage your account settings and preferences.
        </p>
      </div>

      {/* SUCCESS MESSAGE */}
      {/* only shows when successMessage state is not empty */}

      {successMessage && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-5 py-4 rounded-xl mb-6 flex items-center gap-3 font-medium">
          <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm flex-shrink-0">
            ✓
          </span>
          {successMessage}
        </div>
      )}

      {/* ── SECTION 1: PROFILE SETTINGS ───────────────────── */}
      <div className="card mb-6">

        {/* Section header */}

        <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">

          {/* Avatar */}

          <div className="bg-brand-600 text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl flex-shrink-0">
            D
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900">
              Profile Information
            </h3>
            <p className="text-sm text-gray-400">
              Update your personal details
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          {/* FIRST NAME */}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              First Name
            </label>
            <input
              type="text"
              name="firstName"
              value={profileData.firstName}
              onChange={handleProfileChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-300"
            />
          </div>

          {/* LAST NAME */}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Last Name
            </label>
            <input
              type="text"
              name="lastName"
              value={profileData.lastName}
              onChange={handleProfileChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-300"
            />
          </div>

          {/* EMAIL */}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={profileData.email}
              onChange={handleProfileChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-300"
            />
          </div>

          {/* PHONE */}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={profileData.phone}
              onChange={handleProfileChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-300"
            />
          </div>

          {/* COMPANY */}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Company
            </label>
            <input
              type="text"
              name="company"
              value={profileData.company}
              onChange={handleProfileChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-300"
            />
          </div>

          {/* ROLE */}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Role
            </label>
            <select
              name="role"
              value={profileData.role}
              onChange={handleProfileChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-300"
            >
              <option value="Admin">Admin</option>
              <option value="Manager">Manager</option>
              <option value="Viewer">Viewer</option>
            </select>
          </div>

          {/* BIO — spans full width */}

          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Bio
            </label>
            <textarea
              name="bio"
              value={profileData.bio}
              onChange={handleProfileChange}
              rows={3}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-300 resize-none"
            />
          </div>

        </div>
      </div>

      {/* ── SECTION 2: NOTIFICATION SETTINGS ──────────────── */}

      <div className="card mb-6">

        <div className="mb-6 pb-6 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-900">
            Notifications
          </h3>
          <p className="text-sm text-gray-400 mt-0.5">
            Choose what you want to be notified about
          </p>
        </div>

        {/* Notification toggle list */}

        <div className="space-y-5">
          {[
            {
              key: "emailAlerts",
              label: "Email Alerts",
              desc: "Receive important alerts via email"
            },
            {
              key: "newSignups",
              label: "New Signups",
              desc: "Get notified when a new user signs up"
            },
            {
              key: "paymentAlerts",
              label: "Payment Alerts",
              desc: "Get notified for every payment received"
            },
            {
              key: "weeklyReport",
              label: "Weekly Report",
              desc: "Receive a weekly summary every Monday"
            },
            {
              key: "marketingEmails",
              label: "Marketing Emails",
              desc: "Receive product updates and offers"
            },
          ].map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between"
            >
              {/* LEFT — Label and description */}

              <div>
                <p className="text-sm font-semibold text-gray-800">
                  {item.label}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {item.desc}
                </p>
              </div>

              {/* RIGHT — Toggle switch */}

              <Toggle
                isOn={notifications[item.key]}
                onToggle={() => handleNotificationToggle(item.key)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ── SECTION 3: DANGER ZONE ────────────────────────── */}

      <div className="card mb-8 border border-red-100">

        <div className="mb-6 pb-6 border-b border-red-100">
          <h3 className="text-lg font-bold text-red-600">
            Danger Zone
          </h3>
          <p className="text-sm text-gray-400 mt-0.5">
            Irreversible actions — proceed with caution
          </p>
        </div>

        <div className="space-y-4">

          {/* Reset data button */}

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-800">
                Reset Dashboard Data
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                Clears all data and resets to default
              </p>
            </div>
            <button className="border border-red-200 text-red-600 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-red-50 transition-colors duration-200">
              Reset
            </button>
          </div>

          {/* Delete account button */}

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-800">
                Delete Account
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                Permanently deletes your account and all data
              </p>
            </div>
            <button className="bg-red-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-red-700 transition-colors duration-200">
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* SAVE BUTTON */}
      {/* sticky bottom-6 → stays visible at bottom when scrolling */}

      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="btn-primary px-8"
        >
          Save Changes
        </button>
      </div>

    </div>
  )
}

export default Settings;