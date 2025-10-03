import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

// Import pages/components
import SymptomDetector from "./components/symptomdetector";
import Login from "./components/Login"; // combined login/register

function App() {
  return (
    <div style={{ backgroundColor: "#f0f4ff", minHeight: "100vh", color: "#000" }}>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white px-4 shadow-sm">
        <Link className="navbar-brand fw-bold" to="/">mCare</Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item mx-2">
              <Link className="nav-link text-primary" to="/">Discover</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link text-primary" to="/hospital">Find Hospital</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link text-primary" to="/services">Services</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link text-primary" to="/library">Health Library</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link text-primary" to="/symptom-detector">Symptom Detector</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link text-primary" to="/login">Login</Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Page Routing */}
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <div className="d-flex flex-column align-items-center justify-content-center text-center" style={{ minHeight: "80vh" }}>
              <h2 className="mb-4">Your Smart Medical Assistant</h2>
              <div className="input-group mb-5 w-75" style={{ maxWidth: "600px" }}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search for Doctors & Specialities..."
                />
                <button className="btn btn-primary">
                  <i className="bi bi-search"></i>
                </button>
              </div>
              <div className="d-flex flex-wrap justify-content-center gap-3">
                <button className="btn btn-outline-primary btn-lg rounded-pill px-4">
                  Book Appointment →
                </button>
                <button className="btn btn-outline-primary btn-lg rounded-pill px-4">
                  Find Hospital →
                </button>
                <button className="btn btn-outline-primary btn-lg rounded-pill px-4">
                  Book Health Check →
                </button>
                <button className="btn btn-outline-primary btn-lg rounded-pill px-4">
                  Get Expert Opinion →
                </button>
                <Link to="/symptom-detector" className="btn btn-primary btn-lg rounded-pill px-4">
                  Go to Symptom Detector →
                </Link>
              </div>
            </div>
          }
        />

        {/* Symptom Detector Page */}
        <Route path="/symptom-detector" element={<SymptomDetector />} />

        {/* Login/Register Page */}
        <Route path="/login" element={<Login />} />

        {/* Placeholder pages */}
        <Route path="/hospital" element={<h2 className="text-center mt-5">Hospital Finder (Coming Soon)</h2>} />
        <Route path="/services" element={<h2 className="text-center mt-5">Services (Coming Soon)</h2>} />
        <Route path="/library" element={<h2 className="text-center mt-5">Health Library (Coming Soon)</h2>} />
      </Routes>
    </div>
  );
}

export default App;
