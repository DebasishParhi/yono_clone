import React, { useState } from "react";
import {
  FaBook,
  FaBan,
  FaUserEdit,
  FaSearch,
  FaBell,
  FaCheckCircle,
  FaCreditCard,
  FaDownload,
  FaMobileAlt,
  FaLock,
  FaUniversity,
  FaArrowRight,
} from "react-icons/fa";

import "./Services.css";

const Services = () => {
  const [search, setSearch] = useState("");

  const servicesData = [
    {
      id: 1,
      name: "Cheque Book Request",
      description: "Request a new cheque book instantly.",
      status: "Available",
      icon: <FaBook />,
    },
    {
      id: 2,
      name: "Stop Payment",
      description: "Stop cheque payments securely.",
      status: "Secure",
      icon: <FaBan />,
    },
    {
      id: 3,
      name: "Update Contact Details",
      description: "Update mobile number and email address.",
      status: "Updated",
      icon: <FaUserEdit />,
    },
    {
      id: 4,
      name: "Card Management",
      description: "Block/unblock debit and credit cards.",
      status: "Active",
      icon: <FaCreditCard />,
    },
    {
      id: 5,
      name: "Mobile Banking",
      description: "Activate mobile banking services.",
      status: "Enabled",
      icon: <FaMobileAlt />,
    },
    {
      id: 6,
      name: "Internet Banking Security",
      description: "Manage passwords and security settings.",
      status: "Protected",
      icon: <FaLock />,
    },
  ];

  const filteredServices = servicesData.filter((service) =>
    service.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="services-container">
      {/* HEADER */}
      <div className="services-header">
        <div>
          <h2>Banking Services</h2>

          <p>
            Access banking services including cheque requests,
            card management, profile updates, and security controls.
          </p>
        </div>

        <button className="support-btn">
          <FaUniversity />
          Customer Support
        </button>
      </div>

      {/* SUMMARY */}
      <div className="services-summary">
        <div className="summary-card purple">
          <FaCheckCircle className="summary-icon" />

          <div>
            <h3>24 Services</h3>
            <p>Available Services</p>
          </div>
        </div>

        <div className="summary-card blue">
          <FaBell className="summary-icon" />

          <div>
            <h3>5 Alerts</h3>
            <p>Service Notifications</p>
          </div>
        </div>

        <div className="summary-card green">
          <FaLock className="summary-icon" />

          <div>
            <h3>100%</h3>
            <p>Secure Banking</p>
          </div>
        </div>

        <div className="summary-card orange">
          <FaDownload className="summary-icon" />

          <div>
            <h3>18 Reports</h3>
            <p>Downloaded Statements</p>
          </div>
        </div>
      </div>

      {/* SEARCH */}
      <div className="search-box">
        <FaSearch />

        <input
          type="text"
          placeholder="Search services..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* SERVICES GRID */}
      <div className="services-grid">
        {filteredServices.map((service) => (
          <div className="service-card" key={service.id}>
            <div className="service-top">
              <div className="service-icon">
                {service.icon}
              </div>

              <span className="status">
                {service.status}
              </span>
            </div>

            <div className="service-content">
              <h3>{service.name}</h3>

              <p>{service.description}</p>
            </div>

            {/* PROGRESS */}
            <div className="progress-section">
              <div className="progress-top">
                <span>Service Usage</span>
                <span>85%</span>
              </div>

              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
            </div>

            {/* ACTIONS */}
            <div className="service-actions">
              <button>
                Access Service
                <FaArrowRight />
              </button>

              <button className="secondary-btn">
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;