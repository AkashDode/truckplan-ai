import { Navigate, Route, Routes } from "react-router-dom";

import { AuthProvider } from "../auth/AuthContext";
import PrivateRoute from "../auth/PrivateRoute";

import PublicLayout from "../layouts/PublicLayout";
import DashboardLayout from "../layouts/DashboardLayout";

// Public pages
import HomePage from "../pages/public/HomePage";
import AboutPage from "../pages/public/AboutPage";
import ProductsPage from "../pages/public/ProductsPage";
import SolutionsPage from "../pages/public/SolutionsPage";
import TrackingPage from "../pages/public/TrackingPage";
import ContactPage from "../pages/public/ContactPage";
import LoginPage from "../pages/public/LoginPage";
import RegisterPage from "../pages/public/RegisterPage";
import DemoPage from "../pages/public/DemoPage";

// Dashboard pages
import DashboardPage from "../pages/dashboard/DashboardPage";
import OrdersPage from "../pages/dashboard/OrdersPage";
import CreateOrderPage from "../pages/dashboard/CreateOrderPage";
import CustomersPage from "../pages/dashboard/CustomersPage";
import DispatchBoardPage from "../pages/dashboard/DispatchBoardPage";
import TrucksPage from "../pages/dashboard/TrucksPage";
import TrailersPage from "../pages/dashboard/TrailersPage";
import DriversPage from "../pages/dashboard/DriversPage";
import TrackingDashboard from "../pages/dashboard/TrackingDashboard";
import DocumentsPage from "../pages/dashboard/DocumentsPage";
import ReportsPage from "../pages/dashboard/ReportsPage";
import SettingsPage from "../pages/dashboard/SettingsPage";

function AppRoutes() {
  return (
    <AuthProvider>
      <Routes>

        {/* =================================
            PUBLIC WEBSITE
        ================================= */}

        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />

          <Route path="/about" element={<AboutPage />} />

          <Route path="/products" element={<ProductsPage />} />

          <Route path="/solutions" element={<SolutionsPage />} />

          <Route path="/tracking" element={<TrackingPage />} />

          <Route path="/contact" element={<ContactPage />} />

          <Route path="/demo" element={<DemoPage />} />
        </Route>

        {/* =================================
            AUTHENTICATION
        ================================= */}

        <Route path="/login" element={<LoginPage />} />

        <Route path="/register" element={<RegisterPage />} />

        {/* =================================
            PROTECTED DASHBOARD
        ================================= */}

        <Route element={<PrivateRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>

            <Route index element={<DashboardPage />} />

            {/* Orders */}
            <Route path="orders" element={<OrdersPage />} />

            <Route
              path="orders/create"
              element={<CreateOrderPage />}
            />

            {/* Customers */}
            <Route
              path="customers"
              element={<CustomersPage />}
            />

            {/* Dispatch */}
            <Route
              path="dispatch"
              element={<DispatchBoardPage />}
            />

            {/* Fleet */}
            <Route
              path="trucks"
              element={<TrucksPage />}
            />

            <Route
              path="trailers"
              element={<TrailersPage />}
            />

            <Route
              path="drivers"
              element={<DriversPage />}
            />

            {/* Tracking */}
            <Route
              path="tracking"
              element={<TrackingDashboard />}
            />

            {/* Documents */}
            <Route
              path="documents"
              element={<DocumentsPage />}
            />

            {/* Reports */}
            <Route
              path="reports"
              element={<ReportsPage />}
            />

            {/* Settings */}
            <Route
              path="settings"
              element={<SettingsPage />}
            />

          </Route>
        </Route>

        {/* =================================
            FALLBACK
        ================================= */}

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </AuthProvider>
  );
}

export default AppRoutes;
