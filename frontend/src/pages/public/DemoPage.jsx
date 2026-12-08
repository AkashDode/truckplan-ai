import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  CalendarDays,
  Building2,
  Users,
  Truck,
  ClipboardList,
  CheckCircle2,
  ShieldCheck,
  MessageSquare,
  Clock3,
  Headphones,
  AlertCircle,
  Send,
} from "lucide-react";

function DemoPage() {
  const initialForm = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    companyName: "",
    companySize: "",
    businessType: "",
    fleetSize: "",
    interestedIn: [],
    preferredDate: "",
    preferredTime: "",
    message: "",
  };

  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const productOptions = [
    "Order Management",
    "Fleet Management",
    "Driver Management",
    "Dispatch Management",
    "Shipment Tracking",
    "Reports & Analytics",
  ];

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSuccess("");
    setError("");
  };

  const handleProductChange = (product) => {
    setFormData((previous) => {
      const selected = previous.interestedIn;

      return {
        ...previous,
        interestedIn: selected.includes(product)
          ? selected.filter((item) => item !== product)
          : [...selected, product],
      };
    });

    setSuccess("");
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.email.trim() ||
      !formData.companyName.trim()
    ) {
      setError("Please complete all required personal and company details.");
      return;
    }

    if (!formData.businessType || !formData.companySize) {
      setError("Please select your business type and company size.");
      return;
    }

    if (formData.interestedIn.length === 0) {
      setError("Please select at least one platform module.");
      return;
    }

    setLoading(true);

    try {
      // Demo-request API integration will be added after
      // the backend DemoController is confirmed.

      await new Promise((resolve) => setTimeout(resolve, 500));

      setSuccess(
        "Your demo request form is ready, but submission is not connected to the backend yet."
      );
    } catch {
      setError("Unable to process your demo request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* =================================
          DEMO HERO
      ================================= */}

      <section className="page-banner demo-banner">
        <div className="container">

          <div className="page-banner-content">

            <span className="section-eyebrow">
              TRUCKPLAN AI DEMONSTRATION
            </span>

            <h1>
              See How TruckPlan AI
              <span> Fits Your Business.</span>
            </h1>

            <p>
              Tell us about your transportation operations
              and the platform capabilities you're interested in.
            </p>

            <div className="demo-hero-points">

              <span>
                <CheckCircle2 size={16} />
                Explore platform modules
              </span>

              <span>
                <CheckCircle2 size={16} />
                Discuss business requirements
              </span>

              <span>
                <CheckCircle2 size={16} />
                Review operational workflows
              </span>

            </div>

          </div>

        </div>
      </section>

      {/* =================================
          DEMO REQUEST SECTION
      ================================= */}

      <section className="demo-request-section section-padding">
        <div className="container">

          <div className="row g-5">

            {/* Information Panel */}

            <div className="col-lg-4">

              <div className="demo-info-panel">

                <span className="section-eyebrow">
                  YOUR DEMONSTRATION
                </span>

                <h2>
                  Let's Understand Your Operations.
                </h2>

                <p>
                  Share a few details about your business
                  so the demonstration can focus on the
                  workflows that matter to your team.
                </p>

                <div className="demo-info-list">

                  <div className="demo-info-item">
                    <div className="demo-info-icon">
                      <ClipboardList size={21} />
                    </div>

                    <div>
                      <strong>Platform Overview</strong>
                      <span>
                        Explore relevant product modules.
                      </span>
                    </div>
                  </div>

                  <div className="demo-info-item">
                    <div className="demo-info-icon">
                      <Building2 size={21} />
                    </div>

                    <div>
                      <strong>Business Requirements</strong>
                      <span>
                        Discuss your transportation workflows.
                      </span>
                    </div>
                  </div>

                  <div className="demo-info-item">
                    <div className="demo-info-icon">
                      <Users size={21} />
                    </div>

                    <div>
                      <strong>Team Requirements</strong>
                      <span>
                        Understand your operational teams.
                      </span>
                    </div>
                  </div>

                  <div className="demo-info-item">
                    <div className="demo-info-icon">
                      <MessageSquare size={21} />
                    </div>

                    <div>
                      <strong>Questions & Discussion</strong>
                      <span>
                        Share your questions and expectations.
                      </span>
                    </div>
                  </div>

                </div>

                <div className="demo-info-footer">
                  <ShieldCheck size={19} />

                  <span>
                    Submit only information necessary
                    for your demonstration inquiry.
                  </span>
                </div>

              </div>

            </div>

            {/* Demo Form */}

            <div className="col-lg-8">

              <div className="demo-form-card">

                <div className="demo-form-heading">

                  <div className="demo-form-heading-icon">
                    <CalendarDays size={24} />
                  </div>

                  <div>
                    <h3>Request Your Demo</h3>

                    <p>
                      Complete the form below to tell us
                      about your business requirements.
                    </p>
                  </div>

                </div>

                {error && (
                  <div className="demo-alert error">
                    <AlertCircle size={18} />
                    {error}
                  </div>
                )}

                {success && (
                  <div className="demo-alert success">
                    <CheckCircle2 size={18} />
                    {success}
                  </div>
                )}

                <form onSubmit={handleSubmit}>

                  {/* Personal Information */}

                  <div className="demo-form-section">

                    <div className="demo-form-section-heading">
                      <Users size={19} />
                      <h5>Personal Information</h5>
                    </div>

                    <div className="row g-3">

                      <div className="col-md-6">
                        <label htmlFor="firstName">
                          First Name *
                        </label>

                        <input
                          id="firstName"
                          name="firstName"
                          type="text"
                          placeholder="First name"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="lastName">
                          Last Name *
                        </label>

                        <input
                          id="lastName"
                          name="lastName"
                          type="text"
                          placeholder="Last name"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="email">
                          Business Email *
                        </label>

                        <input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="you@company.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="phone">
                          Phone Number
                        </label>

                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="Phone number"
                          value={formData.phone}
                          onChange={handleChange}
                        />
                      </div>

                    </div>
                  </div>

                  {/* Company Information */}

                  <div className="demo-form-section">

                    <div className="demo-form-section-heading">
                      <Building2 size={19} />
                      <h5>Company Information</h5>
                    </div>

                    <div className="row g-3">

                      <div className="col-12">
                        <label htmlFor="companyName">
                          Company Name *
                        </label>

                        <input
                          id="companyName"
                          name="companyName"
                          type="text"
                          placeholder="Enter company name"
                          value={formData.companyName}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="businessType">
                          Business Type *
                        </label>

                        <select
                          id="businessType"
                          name="businessType"
                          value={formData.businessType}
                          onChange={handleChange}
                          required
                        >
                          <option value="">
                            Select business type
                          </option>

                          <option value="trucking-company">
                            Trucking Company
                          </option>

                          <option value="fleet-operator">
                            Fleet Operator
                          </option>

                          <option value="freight-logistics">
                            Freight & Logistics
                          </option>

                          <option value="dispatch-service">
                            Dispatch Service
                          </option>

                          <option value="other">
                            Other
                          </option>
                        </select>
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="companySize">
                          Company Size *
                        </label>

                        <select
                          id="companySize"
                          name="companySize"
                          value={formData.companySize}
                          onChange={handleChange}
                          required
                        >
                          <option value="">
                            Select company size
                          </option>

                          <option value="1-10">1–10 Employees</option>
                          <option value="11-50">11–50 Employees</option>
                          <option value="51-100">51–100 Employees</option>
                          <option value="101-500">101–500 Employees</option>
                          <option value="500+">500+ Employees</option>
                        </select>
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="fleetSize">
                          Fleet Size
                        </label>

                        <select
                          id="fleetSize"
                          name="fleetSize"
                          value={formData.fleetSize}
                          onChange={handleChange}
                        >
                          <option value="">
                            Select fleet size
                          </option>

                          <option value="no-fleet">
                            No Owned Fleet
                          </option>

                          <option value="1-10">1–10 Vehicles</option>
                          <option value="11-50">11–50 Vehicles</option>
                          <option value="51-100">51–100 Vehicles</option>
                          <option value="101-500">101–500 Vehicles</option>
                          <option value="500+">500+ Vehicles</option>
                        </select>
                      </div>

                    </div>
                  </div>

                  {/* Product Interest */}

                  <div className="demo-form-section">

                    <div className="demo-form-section-heading">
                      <Truck size={19} />
                      <h5>Platform Requirements</h5>
                    </div>

                    <p className="demo-form-hint">
                      Which platform modules are you interested in?
                      Select all that apply.
                    </p>

                    <div className="demo-product-options">

                      {productOptions.map((product) => (
                        <label
                          className="demo-product-option"
                          key={product}
                        >

                          <input
                            type="checkbox"
                            checked={formData.interestedIn.includes(product)}
                            onChange={() => handleProductChange(product)}
                          />

                          <span className="demo-custom-checkbox">
                            <CheckCircle2 size={15} />
                          </span>

                          <span>{product}</span>

                        </label>
                      ))}

                    </div>

                  </div>

                  {/* Preferred Schedule */}

                  <div className="demo-form-section">

                    <div className="demo-form-section-heading">
                      <CalendarDays size={19} />
                      <h5>Preferred Demonstration Schedule</h5>
                    </div>

                    <div className="row g-3">

                      <div className="col-md-6">
                        <label htmlFor="preferredDate">
                          Preferred Date
                        </label>

                        <input
                          id="preferredDate"
                          name="preferredDate"
                          type="date"
                          min={new Date().toISOString().split("T")[0]}
                          value={formData.preferredDate}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="preferredTime">
                          Preferred Time
                        </label>

                        <select
                          id="preferredTime"
                          name="preferredTime"
                          value={formData.preferredTime}
                          onChange={handleChange}
                        >
                          <option value="">
                            Select preferred time
                          </option>

                          <option value="morning">
                            Morning
                          </option>

                          <option value="afternoon">
                            Afternoon
                          </option>

                          <option value="evening">
                            Evening
                          </option>
                        </select>
                      </div>

                    </div>

                    <p className="demo-form-hint">
                      Your preferred schedule is a request,
                      not a confirmed booking.
                    </p>

                  </div>

                  {/* Additional Information */}

                  <div className="demo-form-section">

                    <div className="demo-form-section-heading">
                      <MessageSquare size={19} />
                      <h5>Additional Information</h5>
                    </div>

                    <label htmlFor="message">
                      Tell Us About Your Requirements
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      placeholder="Describe your current workflow, challenges or questions..."
                      value={formData.message}
                      onChange={handleChange}
                    />

                  </div>

                  {/* Submit */}

                  <button
                    type="submit"
                    className="btn btn-primary demo-submit-button"
                    disabled={loading}
                  >
                    {loading ? (
                      "Processing Request..."
                    ) : (
                      <>
                        <Send size={17} />
                        Submit Demo Request
                        <ArrowRight size={17} />
                      </>
                    )}
                  </button>

                </form>

                <div className="demo-form-footer">
                  <ShieldCheck size={16} />

                  <span>
                    Your information should only be used
                    for handling your demo inquiry.
                  </span>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =================================
          FINAL CTA
      ================================= */}

      <section className="cta-section">
        <div className="container">

          <div className="cta-content">

            <div>
              <span className="cta-label">
                EXPLORE THE PLATFORM
              </span>

              <h2>
                Discover a More Connected Way to Manage Logistics.
              </h2>

              <p>
                Explore the TruckPlan AI platform and its
                transportation management capabilities.
              </p>
            </div>

            <div className="cta-actions">

              <Link
                to="/products"
                className="btn btn-light btn-lg"
              >
                Explore Products
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/contact"
                className="btn btn-outline-light btn-lg"
              >
                Contact Us
              </Link>

            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default DemoPage;
