import { BrowserRouter as Router, Routes, Route } from "react-router";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import TechnologyAdvance from "./pages/TechnologyAdvance";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/technologyAdvance" element={<TechnologyAdvance />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;