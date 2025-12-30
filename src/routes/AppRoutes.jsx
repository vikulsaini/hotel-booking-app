import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home";
import Rooms from "../pages/Rooms";
import Booking from "../pages/Booking";
import Dashboard from "../pages/Dashboard";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Settings from "../pages/Settings";

import MyBookings from "../pages/MyBookings";

export default function AppRoutes() {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/rooms" element={<Rooms />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
<Route path="/bookings" element={<MyBookings />} />
      {/* Protect settings */}
      <Route
        path="/settings"
        element={
          isLoggedIn ? <Settings /> : <Navigate to="/login" />
        }
      />
    </Routes>
  );
}
