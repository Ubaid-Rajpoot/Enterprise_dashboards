import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import CostBySource from "./pages/CostBySource.jsx";
import EnergyKpiDashboard from "./pages/EnergyKpiDashboard.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/cost-by-source" element={<CostBySource />} />
        <Route path="/energy-kpi-dashboard" element={<EnergyKpiDashboard />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
