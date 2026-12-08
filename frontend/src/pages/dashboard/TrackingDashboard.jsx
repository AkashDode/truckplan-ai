import { useEffect, useState } from "react";
import {
  Search,
  RefreshCw,
  MapPin,
  Package,
  Truck,
  Clock,
  Navigation,
  X,
} from "lucide-react";
import trackingApi from "../../api/trackingApi";

const getStatusClass = (status) => {
  const value = String(status || "").toLowerCase();

  if (["delivered", "completed"].includes(value)) {
    return "status-badge status-success";
  }

  if (["in_transit", "in transit", "picked_up"].includes(value)) {
    return "status-badge status-info";
  }

  if (["delayed", "exception", "cancelled"].includes(value)) {
    return "status-badge status-danger";
  }

  return "status-badge status-warning";
};

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleString();
};

export default function TrackingDashboard() {
  const [shipments, setShipments] = useState([]);
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState("");
  const [detailsError, setDetailsError] = useState("");

  const loadShipments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await trackingApi.getAll();
      const data = response?.data ?? response;
      const records = Array.isArray(data) ? data : data?.content ?? [];

      setShipments(records);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load shipments. Check the tracking API."
      );
    } finally {
      setLoading(false);
    }
  };

  const loadShipmentDetails = async (shipment) => {
    if (!shipment?.id) return;

    setSelectedShipment(shipment);
    setEvents([]);
    setDetailsError("");

    try {
      setDetailsLoading(true);

      const response = await trackingApi.getTrackingEvents(shipment.id);
      const data = response?.data ?? response;

      setEvents(
        Array.isArray(data) ? data : data?.content ?? []
      );
    } catch (err) {
      setDetailsError(
        err.response?.data?.message ||
          "Unable to load tracking events for this shipment."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  useEffect(() => {
    loadShipments();
  }, []);

  const filteredShipments = shipments.filter((shipment) => {
    const query = search.toLowerCase();

    return [
      shipment.trackingNumber,
      shipment.shipmentNumber,
      shipment.orderNumber,
      shipment.origin,
      shipment.destination,
      shipment.status,
    ].some((value) =>
      String(value ?? "").toLowerCase().includes(query)
    );
  });

  const getTrackingNumber = (shipment) =>
    shipment.trackingNumber ||
    shipment.shipmentNumber ||
    shipment.orderNumber ||
    `Shipment #${shipment.id}`;

  const getOrigin = (shipment) =>
    shipment.origin ||
    shipment.originAddress ||
    shipment.pickupLocation ||
    "Not specified";

  const getDestination = (shipment) =>
    shipment.destination ||
    shipment.destinationAddress ||
    shipment.deliveryLocation ||
    "Not specified";

  return (
    <div className="dashboard-page">
      <div className="dashboard-page-header">
        <div>
          <span className="page-eyebrow">SHIPMENT MANAGEMENT</span>
          <h1>Shipment Tracking</h1>
          <p>Monitor shipment progress and review tracking events.</p>
        </div>

        <button
          type="button"
          className="btn btn-outline-custom"
          onClick={loadShipments}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && <div className="alert alert-warning">{error}</div>}

      <div className="dashboard-panel">
        <div className="dashboard-panel-header">
          <div>
            <h3>All Shipments</h3>
            <p>{shipments.length} shipments available</p>
          </div>
        </div>

        <div className="dashboard-toolbar">
          <div className="dashboard-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search tracking number, order or location..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <div className="table-responsive">
          <table className="table dashboard-table align-middle">
            <thead>
              <tr>
                <th>Tracking Number</th>
                <th>Origin</th>
                <th>Destination</th>
                <th>Shipment Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-5">
                    Loading shipments...
                  </td>
                </tr>
              ) : filteredShipments.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-5">
                    <Package size={30} className="mb-2" />
                    <p className="mb-0">No shipments found.</p>
                  </td>
                </tr>
              ) : (
                filteredShipments.map((shipment) => (
                  <tr key={shipment.id}>
                    <td>
                      <strong>{getTrackingNumber(shipment)}</strong>
                    </td>
                    <td>{getOrigin(shipment)}</td>
                    <td>{getDestination(shipment)}</td>
                    <td>
                      {formatDate(
                        shipment.shipmentDate ||
                        shipment.createdAt
                      )}
                    </td>
                    <td>
                      <span className={getStatusClass(shipment.status)}>
                        {shipment.status || "Unknown"}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-custom"
                        onClick={() => loadShipmentDetails(shipment)}
                      >
                        View Tracking
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedShipment && (
        <div className="dashboard-panel mt-4">
          <div className="dashboard-panel-header">
            <div>
              <span className="page-eyebrow">TRACKING DETAILS</span>
              <h3>{getTrackingNumber(selectedShipment)}</h3>
              <p>Shipment movement and event history.</p>
            </div>

            <button
              type="button"
              className="btn btn-outline-custom"
              onClick={() => {
                setSelectedShipment(null);
                setEvents([]);
                setDetailsError("");
              }}
              aria-label="Close tracking details"
            >
              <X size={18} />
            </button>
          </div>

          <div className="tracking-detail-route">
            <div className="tracking-route-point">
              <MapPin size={19} />
              <div>
                <small>ORIGIN</small>
                <strong>{getOrigin(selectedShipment)}</strong>
              </div>
            </div>

            <div className="tracking-route-line" />

            <div className="tracking-route-point">
              <Navigation size={19} />
              <div>
                <small>DESTINATION</small>
                <strong>{getDestination(selectedShipment)}</strong>
              </div>
            </div>
          </div>

          <div className="tracking-current-status">
            <div>
              <span>Current Status</span>
              <h4>
                {selectedShipment.status || "Status unavailable"}
              </h4>
            </div>

            <span className={getStatusClass(selectedShipment.status)}>
              {selectedShipment.status || "Unknown"}
            </span>
          </div>

          <div className="tracking-events-section">
            <h4>Tracking Timeline</h4>

            {detailsLoading ? (
              <p>Loading tracking events...</p>
            ) : detailsError ? (
              <div className="alert alert-warning">{detailsError}</div>
            ) : events.length === 0 ? (
              <p className="text-muted">
                No tracking events available for this shipment.
              </p>
            ) : (
              <div className="tracking-timeline">
                {events.map((event, index) => (
                  <div
                    className="tracking-timeline-item"
                    key={event.id || `${event.eventType}-${index}`}
                  >
                    <div className="tracking-timeline-icon">
                      {index === 0 ? (
                        <Truck size={17} />
                      ) : (
                        <Clock size={17} />
                      )}
                    </div>

                    <div className="tracking-timeline-content">
                      <strong>
                        {event.eventType ||
                          event.status ||
                          "Tracking Update"}
                      </strong>

                      <p>
                        {event.description ||
                          event.notes ||
                          event.location ||
                          "Shipment event recorded."}
                      </p>

                      {event.location && (
                        <span>
                          <MapPin size={13} />
                          {event.location}
                        </span>
                      )}

                      <small>
                        {formatDate(
                          event.eventTime ||
                          event.eventDate ||
                          event.createdAt
                        )}
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
