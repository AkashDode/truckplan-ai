import { useState } from "react";
import {
  Search,
  MapPin,
  Truck,
  Package,
  CalendarDays,
  Clock3,
  CheckCircle2,
  CircleDot,
  AlertCircle,
  ArrowRight,
  Navigation,
  ShieldCheck,
} from "lucide-react";

import trackingApi from "../../api/trackingApi";

function TrackingPage() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [shipment, setShipment] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrackShipment = async (event) => {
    event.preventDefault();

    const value = trackingNumber.trim();

    if (!value) {
      setError("Please enter a tracking number.");
      return;
    }

    setLoading(true);
    setError("");
    setShipment(null);

    try {
      const response = await trackingApi.trackShipment(value);

      setShipment(response);
    } catch (err) {
      const status = err.response?.status;

      if (status === 404) {
        setError("No shipment was found with this tracking number.");
      } else if (status === 401 || status === 403) {
        setError(
          "Public tracking is not currently available. Please contact the carrier."
        );
      } else {
        setError(
          err.response?.data?.message ||
            "Unable to retrieve shipment information. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const getStatus = (value) => {
    if (!value) return "Unknown";

    return String(value)
      .replaceAll("_", " ")
      .replaceAll("-", " ")
      .toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  const getStatusClass = (status) => {
    const normalized = String(status || "").toLowerCase();

    if (normalized.includes("deliver")) return "delivered";
    if (normalized.includes("transit")) return "in-transit";
    if (normalized.includes("cancel")) return "cancelled";
    if (normalized.includes("delay")) return "delayed";

    return "pending";
  };

  const formatDate = (value) => {
    if (!value) return "Not available";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return value;
    }

    return date.toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const shipmentStatus =
    shipment?.status ||
    shipment?.shipmentStatus ||
    "Unknown";

  const trackingEvents =
    shipment?.trackingEvents ||
    shipment?.events ||
    [];

  return (
    <>
      {/* =================================
          TRACKING HERO
      ================================= */}

      <section className="tracking-page-hero">
        <div className="container">

          <div className="tracking-hero-content">

            <span className="section-eyebrow">
              SHIPMENT VISIBILITY
            </span>

            <h1>
              Track Your Shipment
              <span> with Confidence.</span>
            </h1>

            <p>
              Enter your tracking number to look up available
              shipment information and delivery progress.
            </p>

            {/* Tracking Search */}

            <form
              className="tracking-search"
              onSubmit={handleTrackShipment}
            >

              <div className="tracking-input-wrapper">
                <Search size={21} />

                <input
                  type="text"
                  placeholder="Enter your tracking number"
                  value={trackingNumber}
                  onChange={(event) =>
                    setTrackingNumber(event.target.value)
                  }
                  aria-label="Tracking number"
                />

              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="tracking-spinner" />
                    Searching...
                  </>
                ) : (
                  <>
                    Track Shipment
                    <ArrowRight size={17} />
                  </>
                )}
              </button>

            </form>

            {error && (
              <div className="tracking-error">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            <div className="tracking-hero-note">
              <ShieldCheck size={16} />
              <span>
                Use the tracking number provided by your carrier.
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* =================================
          SHIPMENT RESULTS
      ================================= */}

      {shipment && (
        <section className="tracking-results-section section-padding">
          <div className="container">

            <div className="tracking-result-header">

              <div>
                <span className="section-eyebrow">
                  SHIPMENT INFORMATION
                </span>

                <h2>Tracking Results</h2>

                <p>
                  Tracking Number:{" "}
                  <strong>
                    {shipment.trackingNumber || trackingNumber}
                  </strong>
                </p>
              </div>

              <span
                className={`shipment-status-badge ${getStatusClass(
                  shipmentStatus
                )}`}
              >
                <CircleDot size={15} />
                {getStatus(shipmentStatus)}
              </span>

            </div>

            <div className="row g-4">

              {/* Shipment Details */}

              <div className="col-lg-8">

                <div className="tracking-result-card">

                  <h4>Shipment Overview</h4>

                  <div className="shipment-overview-grid">

                    <div className="shipment-overview-item">
                      <div className="shipment-overview-icon">
                        <Package size={21} />
                      </div>

                      <div>
                        <span>Shipment Reference</span>
                        <strong>
                          {shipment.shipmentNumber ||
                            shipment.id ||
                            "Not available"}
                        </strong>
                      </div>
                    </div>

                    <div className="shipment-overview-item">
                      <div className="shipment-overview-icon">
                        <Truck size={21} />
                      </div>

                      <div>
                        <span>Shipment Status</span>
                        <strong>{getStatus(shipmentStatus)}</strong>
                      </div>
                    </div>

                    <div className="shipment-overview-item">
                      <div className="shipment-overview-icon">
                        <MapPin size={21} />
                      </div>

                      <div>
                        <span>Origin</span>
                        <strong>
                          {shipment.origin ||
                            shipment.pickupLocation ||
                            "Not available"}
                        </strong>
                      </div>
                    </div>

                    <div className="shipment-overview-item">
                      <div className="shipment-overview-icon">
                        <Navigation size={21} />
                      </div>

                      <div>
                        <span>Destination</span>
                        <strong>
                          {shipment.destination ||
                            shipment.deliveryLocation ||
                            "Not available"}
                        </strong>
                      </div>
                    </div>

                    <div className="shipment-overview-item">
                      <div className="shipment-overview-icon">
                        <CalendarDays size={21} />
                      </div>

                      <div>
                        <span>Expected Delivery</span>
                        <strong>
                          {formatDate(
                            shipment.estimatedDeliveryDate ||
                              shipment.deliveryDate
                          )}
                        </strong>
                      </div>
                    </div>

                    <div className="shipment-overview-item">
                      <div className="shipment-overview-icon">
                        <Clock3 size={21} />
                      </div>

                      <div>
                        <span>Last Updated</span>
                        <strong>
                          {formatDate(
                            shipment.updatedAt ||
                              shipment.lastUpdated
                          )}
                        </strong>
                      </div>
                    </div>

                  </div>

                </div>

                {/* Tracking Timeline */}

                <div className="tracking-result-card mt-4">

                  <h4>Shipment Journey</h4>

                  {trackingEvents.length > 0 ? (
                    <div className="tracking-timeline">

                      {trackingEvents.map((event, index) => (
                        <div
                          className="tracking-timeline-item"
                          key={event.id || index}
                        >

                          <div className="timeline-marker">
                            <CheckCircle2 size={19} />
                          </div>

                          <div className="timeline-content">

                            <div className="timeline-content-header">
                              <strong>
                                {getStatus(
                                  event.status ||
                                    event.eventType ||
                                    event.description
                                )}
                              </strong>

                              <span>
                                {formatDate(
                                  event.eventTime ||
                                    event.createdAt ||
                                    event.timestamp
                                )}
                              </span>
                            </div>

                            <p>
                              {event.description ||
                                event.location ||
                                "Shipment tracking update"}
                            </p>

                            {event.location && (
                              <span className="timeline-location">
                                <MapPin size={14} />
                                {event.location}
                              </span>
                            )}

                          </div>

                        </div>
                      ))}

                    </div>
                  ) : (
                    <div className="tracking-no-events">
                      <Clock3 size={25} />

                      <strong>No tracking events available</strong>

                      <p>
                        Shipment tracking updates have not been
                        provided yet.
                      </p>
                    </div>
                  )}

                </div>

              </div>

              {/* Additional Details */}

              <div className="col-lg-4">

                <div className="tracking-side-card">

                  <div className="tracking-side-icon">
                    <Truck size={25} />
                  </div>

                  <h5>Shipment Details</h5>

                  <div className="tracking-side-detail">
                    <span>Carrier</span>
                    <strong>
                      {shipment.carrierName || "Not available"}
                    </strong>
                  </div>

                  <div className="tracking-side-detail">
                    <span>Commodity</span>
                    <strong>
                      {shipment.commodity || "Not available"}
                    </strong>
                  </div>

                  <div className="tracking-side-detail">
                    <span>Weight</span>
                    <strong>
                      {shipment.weight
                        ? `${shipment.weight} ${shipment.weightUnit || ""}`
                        : "Not available"}
                    </strong>
                  </div>

                  <div className="tracking-side-detail">
                    <span>Reference</span>
                    <strong>
                      {shipment.referenceNumber || "Not available"}
                    </strong>
                  </div>

                </div>

                <div className="tracking-help-card">
                  <ShieldCheck size={23} />

                  <h5>Need Assistance?</h5>

                  <p>
                    If you have questions about your shipment,
                    contact the transportation provider.
                  </p>

                  <a href="/contact">
                    Contact Support
                    <ArrowRight size={15} />
                  </a>
                </div>

              </div>

            </div>
          </div>
        </section>
      )}

      {/* =================================
          HOW TRACKING WORKS
      ================================= */}

      {!shipment && (
        <section className="tracking-how-section section-padding">
          <div className="container">

            <div className="text-center">

              <span className="section-eyebrow">
                SIMPLE SHIPMENT LOOKUP
              </span>

              <h2 className="section-title">
                How Shipment Tracking Works
              </h2>

              <p className="section-description mx-auto">
                Use your shipment reference to access
                available transportation updates.
              </p>

            </div>

            <div className="row g-4 mt-4">

              <div className="col-md-4">
                <div className="tracking-step-card">

                  <div className="tracking-step-number">01</div>

                  <div className="tracking-step-icon">
                    <Package size={26} />
                  </div>

                  <h5>Enter Tracking Number</h5>

                  <p>
                    Enter the shipment tracking number
                    provided by your transportation provider.
                  </p>

                </div>
              </div>

              <div className="col-md-4">
                <div className="tracking-step-card">

                  <div className="tracking-step-number">02</div>

                  <div className="tracking-step-icon">
                    <Search size={26} />
                  </div>

                  <h5>Look Up Shipment</h5>

                  <p>
                    Submit your tracking number to retrieve
                    the available shipment record.
                  </p>

                </div>
              </div>

              <div className="col-md-4">
                <div className="tracking-step-card">

                  <div className="tracking-step-number">03</div>

                  <div className="tracking-step-icon">
                    <MapPin size={26} />
                  </div>

                  <h5>View Updates</h5>

                  <p>
                    Review the available shipment status
                    and recorded tracking events.
                  </p>

                </div>
              </div>

            </div>
          </div>
        </section>
      )}

    </>
  );
}

export default TrackingPage;
