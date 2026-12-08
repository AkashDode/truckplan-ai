import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Clock3,
  Send,
  MessageSquare,
  Headphones,
  CheckCircle2,
  Building2,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

function ContactPage() {
  const initialForm = {
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phone: "",
    subject: "",
    message: "",
  };

  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSuccess("");
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      setError("Please enter your first and last name.");
      return;
    }

    if (!formData.email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!formData.subject) {
      setError("Please select an inquiry subject.");
      return;
    }

    if (!formData.message.trim()) {
      setError("Please enter your message.");
      return;
    }

    setLoading(true);

    try {
      // Contact API integration will be added after
      // the backend ContactController is confirmed.

      await new Promise((resolve) => setTimeout(resolve, 500));

      setSuccess(
        "Your form is ready, but message submission is not connected to the backend yet."
      );
    } catch {
      setError("Unable to process your inquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const contactOptions = [
    {
      icon: Mail,
      title: "Email Inquiries",
      description: "For general business inquiries",
      value: "Contact through our inquiry form",
    },
    {
      icon: MessageSquare,
      title: "Sales Inquiries",
      description: "For product and platform information",
      value: "Request a product demonstration",
    },
    {
      icon: Headphones,
      title: "Platform Support",
      description: "For platform-related questions",
      value: "Contact our support team",
    },
  ];

  return (
    <>
      {/* =================================
          HERO SECTION
      ================================= */}

      <section className="page-banner contact-banner">
        <div className="container">

          <div className="page-banner-content">

            <span className="section-eyebrow">
              CONTACT TRUCKPLAN AI
            </span>

            <h1>
              Let's Start a
              <span> Conversation.</span>
            </h1>

            <p>
              Have a question about TruckPlan AI?
              Want to explore the platform or discuss your
              transportation management requirements?
              We'd be happy to hear from you.
            </p>

          </div>

        </div>
      </section>

      {/* =================================
          CONTACT SECTION
      ================================= */}

      <section className="contact-main-section section-padding">
        <div className="container">

          <div className="row g-5">

            {/* Contact Information */}

            <div className="col-lg-5">

              <div className="contact-info-content">

                <span className="section-eyebrow">
                  GET IN TOUCH
                </span>

                <h2 className="section-title">
                  How Can We Help Your Business?
                </h2>

                <p className="section-description">
                  Tell us what you're looking for.
                  Whether it's product information, a demo
                  request or a general question, use the
                  form to get started.
                </p>

                <div className="contact-options-list">

                  {contactOptions.map((option, index) => {
                    const Icon = option.icon;

                    return (
                      <div
                        className="contact-option-item"
                        key={index}
                      >

                        <div className="contact-option-icon">
                          <Icon size={22} />
                        </div>

                        <div>
                          <h5>{option.title}</h5>
                          <p>{option.description}</p>
                          <span>{option.value}</span>
                        </div>

                      </div>
                    );
                  })}

                </div>

                <div className="contact-info-note">
                  <ShieldCheck size={20} />

                  <div>
                    <strong>Your information matters</strong>

                    <p>
                      Contact details submitted through a
                      connected inquiry form should be handled
                      securely and used for the stated purpose.
                    </p>
                  </div>
                </div>

              </div>

            </div>

            {/* Contact Form */}

            <div className="col-lg-7">

              <div className="contact-form-card">

                <div className="contact-form-heading">

                  <div className="contact-form-heading-icon">
                    <Send size={23} />
                  </div>

                  <div>
                    <h3>Send Us a Message</h3>

                    <p>
                      Fill in the details below.
                    </p>
                  </div>

                </div>

                {error && (
                  <div className="contact-alert error">
                    <AlertCircle size={18} />
                    {error}
                  </div>
                )}

                {success && (
                  <div className="contact-alert success">
                    <CheckCircle2 size={18} />
                    {success}
                  </div>
                )}

                <form onSubmit={handleSubmit}>

                  <div className="row g-3">

                    <div className="col-md-6">
                      <label htmlFor="firstName">
                        First Name *
                      </label>

                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        placeholder="Enter first name"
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
                        type="text"
                        id="lastName"
                        name="lastName"
                        placeholder="Enter last name"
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
                        type="email"
                        id="email"
                        name="email"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="company">
                        Company Name
                      </label>

                      <input
                        type="text"
                        id="company"
                        name="company"
                        placeholder="Your company"
                        value={formData.company}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="phone">
                        Phone Number
                      </label>

                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="Enter phone number"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="subject">
                        Inquiry Subject *
                      </label>

                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      >
                        <option value="">
                          Select a subject
                        </option>

                        <option value="product-information">
                          Product Information
                        </option>

                        <option value="demo-request">
                          Request a Demo
                        </option>

                        <option value="business-inquiry">
                          Business Inquiry
                        </option>

                        <option value="technical-support">
                          Technical Support
                        </option>

                        <option value="other">
                          Other
                        </option>
                      </select>
                    </div>

                    <div className="col-12">
                      <label htmlFor="message">
                        Your Message *
                      </label>

                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        placeholder="Tell us how we can help..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-12">

                      <button
                        type="submit"
                        className="btn btn-primary contact-submit-button"
                        disabled={loading}
                      >
                        {loading ? (
                          "Processing..."
                        ) : (
                          <>
                            Submit Inquiry
                            <ArrowRight size={17} />
                          </>
                        )}
                      </button>

                    </div>

                  </div>

                </form>

                <div className="contact-form-footer">
                  <ShieldCheck size={16} />
                  <span>
                    Please avoid submitting passwords or other
                    confidential information.
                  </span>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =================================
          SUPPORT SECTION
      ================================= */}

      <section className="contact-support-section section-padding">
        <div className="container">

          <div className="text-center">

            <span className="section-eyebrow">
              EXPLORE TRUCKPLAN AI
            </span>

            <h2 className="section-title">
              Looking for Something Specific?
            </h2>

            <p className="section-description mx-auto">
              Explore the platform or learn more about
              how TruckPlan AI organizes transportation workflows.
            </p>

          </div>

          <div className="row g-4 mt-4">

            <div className="col-md-4">
              <div className="contact-support-card">

                <div className="contact-support-icon">
                  <Building2 size={25} />
                </div>

                <h5>About TruckPlan AI</h5>

                <p>
                  Learn about our platform approach,
                  mission and vision.
                </p>

                <Link to="/about">
                  Learn More
                  <ArrowRight size={16} />
                </Link>

              </div>
            </div>

            <div className="col-md-4">
              <div className="contact-support-card">

                <div className="contact-support-icon">
                  <Truck size={25} />
                </div>

                <h5>Explore Products</h5>

                <p>
                  Discover fleet, order, driver and
                  dispatch management modules.
                </p>

                <Link to="/products">
                  View Products
                  <ArrowRight size={16} />
                </Link>

              </div>
            </div>

            <div className="col-md-4">
              <div className="contact-support-card">

                <div className="contact-support-icon">
                  <MessageSquare size={25} />
                </div>

                <h5>Request a Demo</h5>

                <p>
                  Explore the platform through a
                  demonstration inquiry.
                </p>

                <Link to="/demo">
                  Request Demo
                  <ArrowRight size={16} />
                </Link>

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
                LET'S CONNECT
              </span>

              <h2>
                Let's Make Your Logistics Operations More Organized.
              </h2>

              <p>
                Explore TruckPlan AI and discover its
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
                to="/demo"
                className="btn btn-outline-light btn-lg"
              >
                Request Demo
              </Link>

            </div>

          </div>

        </div>
      </section>
    </>
  );
}

export default ContactPage;
