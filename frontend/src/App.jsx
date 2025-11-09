// src/App.jsx
import React from "react";
import Navbar from "./components/navbar.jsx";
import Home from "./components/Home.jsx";
import Doctors from "./components/Doctors.jsx";
import Beds from "./components/Beds.jsx";
import LoginPage from "./components/LoginPage.jsx";
import Signup from "./components/Signup.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Dashboard from "./components/Dashboard.jsx";
import AdminDashboard from "./components/AdminDashboard.jsx";
import MyAppointments from "./components/MyAppointments.jsx";
import SymptomChecker from "./components/SymptomChecker.jsx";
import EmergencyButton from "./components/EmergencyButton.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <ToastContainer position="top-right" autoClose={3000} theme="light" />

      <div className="w-screen min-h-screen bg-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/symptom-checker" element={<SymptomChecker />} />
          <Route path="/beds" element={<Beds />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/my-appointments" element={<MyAppointments />} />
        </Routes>
        
        {/* Floating Emergency Button */}
        <EmergencyButton />
      </div>
    </Router>
  );
}
