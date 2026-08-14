import React, { useState } from "react";
import {
  FaShieldAlt,
  FaHeartbeat,
  FaCarCrash,
  FaHome,
  FaUserShield,
  FaPlusCircle,
  FaSearch,
  FaDownload,
  FaBell,
  FaCheckCircle,
} from "react-icons/fa";

import "./Insurance.css";

const Insurance = () => {
  const [search, setSearch] = useState("");

  const insuranceData = [
    {
      id: 1,
      type: "Health Insurance",
      provider: "Star Health",
      premium: "₹18,500 / Year",
      coverage: "₹10,00,000",
      renewal: "15 Dec 2026",
      status: "Active",
      icon: <FaHeartbeat />,
    },
    {
      id: 2,
      type: "Car Insurance",
      provider: "ICICI Lombard",
      premium: "₹12,000 / Year",
      coverage: "₹6,00,000",
      renewal: "20 Aug 2026",
      status: "Active",
      icon: <FaCarCrash />,
    },
    {
      id: 3,
      type: "Home Insurance",
      provider: "HDFC Ergo",
      premium: "₹8,500 / Year",
      coverage: "₹25,00,000",
      renewal: "10 Jan 2027",
      status: "Pending",
      icon: <FaHome />,
    },
  ];

  const filteredInsurance = insuranceData.filter((item) =>
    item.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="insurance-container">
      {/* HEADER */}
      <div className="insurance-header">
        <div>
          <h2>Insurance Management</h2>

          <p>
            Manage life, health, motor, and property insurance
            policies with premium tracking and renewal alerts.
          </p>
        </div>

        <button className="add-policy-btn">
          <FaPlusCircle />
          Add Policy
        </button>
      </div>

      {/* SUMMARY */}
      <div className="insurance-summary">
        <div className="summary-card purple">
          <FaShieldAlt className="summary-icon" />

          <div>
            <h3>₹41,00,000</h3>
            <p>Total Coverage</p>
          </div>
        </div>

        <div className="summary-card green">
          <FaCheckCircle className="summary-icon" />

          <div>
            <h3>3 Active</h3>
            <p>Insurance Policies</p>
          </div>
        </div>

        <div className="summary-card blue">
          <FaBell className="summary-icon" />

          <div>
            <h3>2 Renewals</h3>
            <p>Upcoming Alerts</p>
          </div>
        </div>

        <div className="summary-card orange">
          <FaUserShield className="summary-icon" />

          <div>
            <h3>100%</h3>
            <p>Secure Protection</p>
          </div>
        </div>
      </div>

      {/* SEARCH */}
      <div className="search-box">
        <FaSearch />

        <input
          type="text"
          placeholder="Search insurance..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* INSURANCE LIST */}
      <div className="insurance-list">
        {filteredInsurance.map((insurance) => (
          <div className="insurance-card" key={insurance.id}>
            <div className="insurance-top">
              <div className="insurance-title">
                <div className="insurance-icon">
                  {insurance.icon}
                </div>

                <div>
                  <h3>{insurance.type}</h3>
                  <p>{insurance.provider}</p>
                </div>
              </div>

              <span
                className={`status ${
                  insurance.status === "Active"
                    ? "active"
                    : "pending"
                }`}
              >
                {insurance.status}
              </span>
            </div>

            {/* DETAILS */}
            <div className="insurance-details">
              <div>
                <span>Premium</span>
                <h4>{insurance.premium}</h4>
              </div>

              <div>
                <span>Coverage</span>
                <h4>{insurance.coverage}</h4>
              </div>

              <div>
                <span>Renewal Date</span>
                <h4>{insurance.renewal}</h4>
              </div>
            </div>

            {/* PROGRESS */}
            <div className="progress-section">
              <div className="progress-top">
                <span>Policy Utilization</span>
                <span>82%</span>
              </div>

              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
            </div>

            {/* ACTIONS */}
            <div className="insurance-actions">
              <button>
                View Policy
              </button>

              <button className="secondary-btn">
                <FaDownload />
                Download PDF
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Insurance;