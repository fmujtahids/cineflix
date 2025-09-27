import React from "react";
import { Link } from "react-router-dom";

const navbg = {
  backgroundColor: "#030c1c",
  boxShadow: "0 2px 5px rgba(0,0,0,0.5)",
};

const flexlogo = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "10px",
};

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg text-white" style={navbg}>
      <div className="container-fluid">
        <Link to="/" className="navbar-brand text-white" style={{ textDecoration: "none" }}>
          <div style={flexlogo}>
            <i className="fa-solid fa-clapperboard fa-2x p-3 text-white"></i>
            <span className="text-white">Cineflix</span>
          </div>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link
                to="/"
                className="nav-link text-white"
                style={{ textDecoration: "none" }}
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/About"
                className="nav-link text-white"
                style={{ textDecoration: "none" }}
              >
                About
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
