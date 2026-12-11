import { useState } from "react";
import {
  Menu,
  X,
  Truck,
  ArrowRight,
  Moon,
  Sun,
} from "lucide-react";

import { useTheme } from "../context/ThemeContext";
import { Link, NavLink, Outlet } from "react-router-dom";

function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  const closeMenu = () => setMenuOpen(false);

  const navigation = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Products", path: "/products" },
    { label: "Solutions", path: "/solutions" },
    { label: "Tracking", path: "/tracking" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <div className="public-layout">
      {/* Navigation */}
      <header className="public-navbar">
        <div className="container public-navbar-inner">
          <Link
            to="/"
            className="brand-logo"
            onClick={closeMenu}
          >
            <span className="brand-icon">
              <Truck size={23} />
            </span>

            <span>
              TruckPlan
              <span className="brand-highlight"> AI</span>
            </span>
          </Link>

          <nav
            className={`public-nav-links ${
              menuOpen ? "active" : ""
            }`}
          >
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? "active" : ""
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="public-nav-actions">
            <button
              type="button" 
              className="theme-toggle-button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
>
              {isDark ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <Link
              to="/login"
              className="btn btn-outline-primary"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="btn btn-primary"
            >
              Get Started
              <ArrowRight size={16} />
            </Link>
          </div>

          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Page Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="public-footer">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <Link to="/" className="brand-logo">
                <span className="brand-icon">
                  <Truck size={23} />
                </span>

                <span>
                  TruckPlan
                  <span className="brand-highlight"> AI</span>
                </span>
              </Link>

              <p className="footer-description mt-3">
                Simplifying transportation management with
                intelligent logistics, fleet management and
                shipment visibility.
              </p>
            </div>

            <div className="col-lg-2 col-md-6">
              <h6 className="footer-heading">Company</h6>

              <div className="footer-column">
                <Link to="/about">About Us</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/demo">Request Demo</Link>
              </div>
            </div>

            <div className="col-lg-2 col-md-6">
              <h6 className="footer-heading">Platform</h6>

              <div className="footer-column">
                <Link to="/products">Products</Link>
                <Link to="/solutions">Solutions</Link>
                <Link to="/tracking">Shipment Tracking</Link>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <h6 className="footer-heading">Get Started</h6>

              <p className="footer-description">
                Discover a smarter way to manage your
                transportation business.
              </p>

              <Link
                to="/demo"
                className="btn btn-primary mt-2"
              >
                Request a Demo
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()} TruckPlan AI.
              All rights reserved.
            </p>

            <div>
              <Link to="/contact">Privacy</Link>
              <Link to="/contact">Terms</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default PublicLayout;
