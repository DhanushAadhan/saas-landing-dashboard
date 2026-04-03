import { BrowserRouter, Routes, Route } from "react-router-dom"

import Landing from "./pages/Landing"
import Dashboard from "./pages/Dashboard"

function App() {
  return (

    <BrowserRouter>
      <Routes>

        {/* "/" - shows the Landing page (home) */}
        <Route path="/" element={<Landing />} />

        {/* "/dashboard/*" - shows the Dashboard */}
        <Route path="/dashboard/*" element={<Dashboard />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App;