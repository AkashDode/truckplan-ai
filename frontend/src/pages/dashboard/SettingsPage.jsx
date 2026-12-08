import { useEffect, useState } from "react";
import {
  RefreshCw,
  Download,
  Package,
  Truck,
  Users,
  Activity,
  TrendingUp,
  CalendarDays,
  FileBarChart,
} from "lucide-react";
import reportApi from "../../api/reportApi";

const initialReport = {
  totalOrders: 0,
  pendingOrders: 0,
  completedOrders: 0,
  totalDispatches: 0,
  activeDispatches: 0,
  completedDispatches: 0,
  totalTrucks: 0,
  availableTrucks: 0,
  totalDrivers: 0,
  availableDrivers: 0,
};

const MetricCard = ({ title, value, description, icon: Icon }) => (
  <div className="dashboard-kpi-card">
    <div className="dashboard-kpi-content">
      <span>{title}</span>
      <h2>{value ?? 0}</h2>
      <small>{description}</small>
    </div>
    <div className="dashboard-kpi-icon">
      <Icon size={22} />
    </div>
  </div>
);

const downloadCsv = (data, filename) => {
  const rows = Array.isArray(data) ? data : data?.content ?? [];

  if (!rows.length) {
    throw new Error("No report data available to export.");
  }

  const headers = [...new Set(rows.flatMap((row) => Object.keys(row)))];

  const escapeCsv = (value) => {
    const text = String(value ?? "");
    return `"${text.replace(/"/g, '""')}"`;
  };

  const csv = [
    headers.map(escapeCsv).join(","),
    ...rows.map((row) =>
      headers.map((header) => escapeCsv(row[header])).join(",")
    ),
  ].join("\n");

  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = window.URL.createObjectURL(blob);
  const link = window.document.createElement("a");

  link.href = url;
  link.download = filename;
  window.document.body.appendChild(link);
  link.click();
  link.remove();

  window.URL.revokeObjectURL(url);
};

export default function ReportsPage() {
  const [report, setReport] = useState(initialReport);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");
  const [exportError, setExportError] = useState("");
  const [reportType, setReportType] = useState("orders");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const loadDashboardReport = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await reportApi.getDashboard();
      const data = response?.data ?? response;

      setReport({
        ...initialReport,
        ...(data || {}),
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load dashboard reports. Check the reports API."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardReport();
  }, []);

  const handleExport = async () => {
    try {
      setExporting(true);
      setExportError("");

      const params = {};

      if (dateFrom) params.from = dateFrom;
      if (dateTo) params.to = dateTo;

      if (dateFrom && dateTo && dateFrom > dateTo) {
        throw new Error("Start date cannot be after end date.");
      }

      let response;

      switch (reportType) {
        case "orders":
          response = await reportApi.getOrders(params);
          break;
        case "dispatches":
          response = await reportApi.getDispatches(params);
          break;
        case "fleet":
          response = await reportApi.getFleet(params);
          break;
        case "drivers":
          response = await reportApi.getDrivers(params);
          break;
        default:
          throw new Error("Select a valid report type.");
      }

      const data = response?.data ?? response;

      if (data instanceof Blob) {
        const url = window.URL.createObjectURL(data);
        const link = window.document.createElement("a");

        link.href = url;
        link.download = `truckplan-${reportType}-report.csv`;
        window.document.body.appendChild(link);
        link.click();
        link.remove();

        window.URL.revokeObjectURL(url);
      } else {
        downloadCsv(data, `truckplan-${reportType}-report.csv`);
      }
    } catch (err) {
      setExportError(
        err.response?.data?.message ||
          err.message ||
          "Unable to export report."
      );
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-page-header">
        <div>
          <span className="page-eyebrow">BUSINESS INTELLIGENCE</span>
          <h1>Reports & Analytics</h1>
          <p>Review operational performance across your business.</p>
        </div>

        <button
          type="button"
          className="btn btn-outline-custom"
          onClick={loadDashboardReport}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh Reports
        </button>
      </div>

      {error && <div className="alert alert-warning">{error}</div>}

      <div className="dashboard-section-heading">
        <div>
          <h3>Operations Overview</h3>
          <p>Key metrics from your logistics operations.</p>
        </div>
      </div>

      <div className="dashboard-kpi-grid">
        <MetricCard
          title="Total Orders"
          value={loading ? "—" : report.totalOrders}
          description={`${report.pendingOrders} pending orders`}
          icon={Package}
        />

        <MetricCard
          title="Completed Orders"
          value={loading ? "—" : report.completedOrders}
          description="Successfully completed"
          icon={TrendingUp}
        />

        <MetricCard
          title="Total Dispatches"
          value={loading ? "—" : report.totalDispatches}
          description={`${report.activeDispatches} active dispatches`}
          icon={Activity}
        />

        <MetricCard
          title="Fleet Vehicles"
          value={loading ? "—" : report.totalTrucks}
          description={`${report.availableTrucks} available trucks`}
          icon={Truck}
        />

        <MetricCard
          title="Total Drivers"
          value={loading ? "—" : report.totalDrivers}
          description={`${report.availableDrivers} available drivers`}
          icon={Users}
        />

        <MetricCard
          title="Completed Dispatches"
          value={loading ? "—" : report.completedDispatches}
          description="Completed dispatch operations"
          icon={FileBarChart}
        />
      </div>

      <div className="dashboard-panel mt-4">
        <div className="dashboard-panel-header">
          <div>
            <h3>Export Reports</h3>
            <p>Generate reports for a selected category and date range.</p>
          </div>
          <Download size={20} />
        </div>

        {exportError && (
          <div className="alert alert-warning">{exportError}</div>
        )}

        <div className="dashboard-form-grid">
          <div className="form-group">
            <label htmlFor="reportType">Report Category</label>
            <select
              id="reportType"
              className="form-select"
              value={reportType}
              onChange={(event) => setReportType(event.target.value)}
            >
              <option value="orders">Orders Report</option>
              <option value="dispatches">Dispatch Report</option>
              <option value="fleet">Fleet Report</option>
              <option value="drivers">Drivers Report</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="dateFrom">
              <CalendarDays size={15} className="me-1" />
              From Date
            </label>
            <input
              id="dateFrom"
              type="date"
              className="form-control"
              value={dateFrom}
              onChange={(event) => setDateFrom(event.target.value)}
              max={dateTo || undefined}
            />
          </div>

          <div className="form-group">
            <label htmlFor="dateTo">
              <CalendarDays size={15} className="me-1" />
              To Date
            </label>
            <input
              id="dateTo"
              type="date"
              className="form-control"
              value={dateTo}
              onChange={(event) => setDateTo(event.target.value)}
              min={dateFrom || undefined}
            />
          </div>
        </div>

        <div className="d-flex justify-content-end mt-4">
          <button
            type="button"
            className="btn btn-primary-custom"
            onClick={handleExport}
            disabled={exporting}
          >
            <Download size={17} />
            {exporting ? "Generating..." : "Export CSV"}
          </button>
        </div>
      </div>
    </div>
  );
}
