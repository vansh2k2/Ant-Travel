import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";

// Pages
import Home from "./pages/Home";
import Browse from "./pages/Browse";
import BusDetails from "./pages/BusDetails";
import Booking from "./pages/Booking";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="browse" element={<Browse />} />
        <Route path="buses/:busId" element={<BusDetails />} />
        <Route path="booking/:busId" element={<Booking />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
