
import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  Truck,
  Container,
  UserRound,
  ClipboardList,
  MapPin,
  FileText,
  BarChart3,
  Settings,
  Bell,
  Moon,
  Sun,
  Menu,
  X,
  LogOut,
  ChevronDown,
  Building2,
} from "lucide-react";

import { useAuth } from "../auth/AuthContext";
import { useTheme } from "../context/ThemeContext";

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  const navigationGroups = [
    {
      title: "OVERVIEW",
      items: [
        {
          label: "Dashboard",
          path: "/dashboard",
          icon: LayoutDashboard,
        },
      ],
    },
    {
      title: "OPERATIONS",
      items: [
        {
          label: "Orders",
          path: "/dashboard/orders",
          icon: ShoppingCart,
        },
        {
          label: "Customers",
          path: "/dashboard/customers",
          icon: Users,
        },
        {
          label: "Dispatch Board",
          path: "/dashboard/dispatch",
          icon: ClipboardList,
        },
        {
          label: "Tracking",
          path: "/dashboard/tracking",
          icon: MapPin,
        },
      ],
    },
    {
      title: "FLEET MANAGEMENT",
      items: [
        {
          label: "Trucks",
          path: "/dashboard/trucks",
          icon: Truck,
        },
        {
          label: "Trailers",
          path: "/dashboard/trailers",
          icon: Container,
        },
        {
          label: "Drivers",
          path: "/dashboard/drivers",
          icon: UserRound,
        },
      ],
    },
    {
      title: "MANAGEMENT",
      items: [
        {
          label: "Documents",
          path: "/dashboard/documents",
          icon: FileText,
        },
        {
          label: "Reports",
          path: "/dashboard/reports",
          icon: BarChart3,
        },
        {
          label: "Settings",
          path: "/dashboard/settings",
          icon: Settings,
        },
      ],
    },
  ];

  const getPageTitle = () => {
    const currentPath = location.pathname;

    for (const group of navigationGroups) {
      const item = group.items.find(
        (navigationItem) => navigationItem.path === currentPath
      );

      if (item) return item.label;
    }

    return "Dashboard";
  };

  const handleLogout = () => {
    setProfileOpen(false);
    logout();
  };

  const getInitials = () => {
    const name = user?.username || user?.email || "User";

    return name
      .split(/[\s@._-]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");
  };

  return (
    <div className="dashboard-layout">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`dashboard-sidebar ${
          sidebarOpen ? "sidebar-open" : ""
        }`}
      >
        {/* Sidebar Header */}
        <div className="sidebar-header">
          <Link
            to="/dashboard"
            className="sidebar-brand"
            onClick={() => setSidebarOpen(false)}
          >
            <span className="sidebar-brand-icon">
              <Truck size={24} />
            </span>

            <span>
              TruckPlan
              <span className="brand-highlight"> AI</span>
            </span>
          </Link>

          <button
            type="button"
            className="sidebar-close-button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        {/* Company Workspace */}
        <div className="sidebar-company">
          <div className="company-avatar">
            <Building2 size={19} />
          </div>

          <div className="company-info">
            <span className="sidebar-company-label">
              WORKSPACE
            </span>

            <strong className="sidebar-company-name">
              {user?.companyName || "My Company"}
            </strong>
          </div>
        </div>

        {/* Sidebar Navigation */}
        <nav className="sidebar-navigation">
          {navigationGroups.map((group) => (
            <div className="sidebar-group" key={group.title}>
              <p className="sidebar-section-title">
                {group.title}
              </p>

              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/dashboard"}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      `sidebar-link ${
                        isActive ? "active" : ""
                      }`
                    }
                  >
                    <span className="sidebar-link-icon">
                      <Icon size={19} />
                    </span>

                    <span className="sidebar-link-label">
                      {item.label}
                    </span>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="sidebar-footer">
          <div className="sidebar-help-card">
            <strong>Need assistance?</strong>
            <span>Contact our support team.</span>
            <Link to="/contact">Get Support</Link>
          </div>

          <p>TruckPlan AI · Fleet Management</p>
        </div>
      </aside>

      {/* Main Application Area */}
      <div className="dashboard-main">
        {/* Topbar */}
        <header className="dashboard-topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="topbar-menu-button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={22} />
            </button>

            <div>
              <h1 className="topbar-title">
                {getPageTitle()}
              </h1>

              <p className="topbar-subtitle">
                Manage your transportation operations
              </p>
            </div>
          </div>

          <div className="topbar-right">
            {/* Dark Mode Toggle */}
            <button
              type="button"
              className="topbar-icon-button theme-toggle-button"
              onClick={toggleTheme}
              aria-label={
                isDark
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title={
                isDark
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >
              {isDark ? (
                <Sun size={20} />
              ) : (
                <Moon size={20} />
              )}
            </button>

            {/* Notifications */}
            <button
              type="button"
              className="topbar-icon-button"
              aria-label="Notifications"
              title="Notifications"
            >
              <Bell size={20} />
              <span className="notification-dot" />
            </button>

            {/* Profile */}
            <div className="topbar-profile-wrapper">
              <button
                type="button"
                className="topbar-profile"
                onClick={() =>
                  setProfileOpen((open) => !open)
                }
                aria-expanded={profileOpen}
                aria-label="Open account menu"
              >
                <span className="profile-avatar">
                  {getInitials()}
                </span>

                <span className="profile-info">
                  <strong>
                    {user?.username || "User"}
                  </strong>

                  <small>
                    {user?.role || "Company User"}
                  </small>
                </span>

                <ChevronDown size={16} />
              </button>

              {profileOpen && (
                <div className="profile-dropdown">
                  <div className="profile-dropdown-header">
                    <strong>
                      {user?.username || "User"}
                    </strong>

                    <small>
                      {user?.email || ""}
                    </small>
                  </div>

                  <Link
                    to="/dashboard/settings"
                    onClick={() => setProfileOpen(false)}
                  >
                    <Settings size={16} />
                    Account Settings
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dashboard Page Content */}
        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
