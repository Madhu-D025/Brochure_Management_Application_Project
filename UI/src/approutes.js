// src/AppRoutes.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./components/pages/dashboard";
import ViewLogDetails from "./components/pages/ViewLogDetails";
import CreateBrochure from "./components/pages/CreateBrochure";
import ViewBrochure from "./components/pages/ViewBrochure";
import LoginRegister from "./components/pages/loginregister";
import ViewLogTableDetails from "./components/pages/ViewLogTableDetails";


 // AppRoutes Component
 const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LoginRegister />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/viewlogdetails" element={<ViewLogDetails />} />
      <Route path="/viewsharelogdetails" element={<ViewLogTableDetails />} />
      <Route path="/viewbrochure" element={<ViewBrochure />} />
      <Route path="/createBrochure" element={<CreateBrochure />} />
    </Routes>
  );
};

export default AppRoutes;
