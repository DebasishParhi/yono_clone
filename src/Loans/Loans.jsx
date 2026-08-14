import React, { useState } from "react";
import {
  FaHome,
  FaCar,
  FaUserTie,
  FaUniversity,
  FaMoneyCheckAlt,
  FaSearch,
  FaCheckCircle,
  FaClock,
  FaDownload,
  FaArrowRight,
} from "react-icons/fa";

import "./Loans.css";

const Loans = () => {
  const [search, setSearch] = useState("");

  const loanData = [
    {
      id: 1,
      type: "Home Loan",
      amount: "₹45,00,000",
      emi: "₹32,500",
      dueDate: "15 May 2026",
      status: "Active",
      icon: <FaHome />,
    },
    {
      id: 2,
      type: "Car Loan",
      amount: "₹8,50,000",
      emi: "₹14,200",
      dueDate: "20 May 2026",
      status: "Running",
      icon: <FaCar />,
    },
    {
      id: 3,
      type: "Personal Loan",
      amount: "₹3,00,000",
      emi: "₹8,900",
      dueDate: "10 May 2026",
      status: "Approved",
      icon: <FaUserTie />,
    },
  ];

  const filteredLoans = loanData.filter((loan) =>
    loan.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="loans-container">
      {/* HEADER */}
      <div className="loans-header">
        <div>
          <h2>Loan Management</h2>

          <p>
            Track your loans, EMIs, due dates, approvals, and repayment
            schedules in one place.
          </p>
        </div>

        <button className="apply-loan-btn">
          <FaMoneyCheckAlt />
          Apply Loan
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="loan-summary">
        <div className="summary-card purple">
          <FaUniversity className="summary-icon" />

          <div>
            <h3>₹56,50,000</h3>
            <p>Total Outstanding</p>
          </div>
        </div>

        <div className="summary-card green">
          <FaCheckCircle className="summary-icon" />

          <div>
            <h3>3 Active</h3>
            <p>Running Loans</p>
          </div>
        </div>

        <div className="summary-card blue">
          <FaClock className="summary-icon" />

          <div>
            <h3>15 May</h3>
            <p>Next EMI Date</p>
          </div>
        </div>

        <div className="summary-card orange">
          <FaMoneyCheckAlt className="summary-icon" />

          <div>
            <h3>₹55,600</h3>
            <p>Total EMI</p>
          </div>
        </div>
      </div>

      {/* SEARCH */}
      <div className="search-box">
        <FaSearch />

        <input
          type="text"
          placeholder="Search loans..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* LOAN LIST */}
      <div className="loan-list">
        {filteredLoans.map((loan) => (
          <div className="loan-card" key={loan.id}>
            <div className="loan-top">
              <div className="loan-title">
                <div className="loan-icon">
                  {loan.icon}
                </div>

                <div>
                  <h3>{loan.type}</h3>
                  <p>EMI Due: {loan.dueDate}</p>
                </div>
              </div>

              <span
                className={`status ${
                  loan.status === "Active"
                    ? "active"
                    : loan.status === "Running"
                    ? "running"
                    : "approved"
                }`}
              >
                {loan.status}
              </span>
            </div>

            <div className="loan-details">
              <div>
                <span>Loan Amount</span>
                <h4>{loan.amount}</h4>
              </div>

              <div>
                <span>Monthly EMI</span>
                <h4>{loan.emi}</h4>
              </div>
            </div>

            <div className="progress-section">
              <div className="progress-top">
                <span>Repayment Progress</span>
                <span>72%</span>
              </div>

              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
            </div>

            <div className="loan-actions">
              <button>
                View Details
                <FaArrowRight />
              </button>

              <button className="secondary-btn">
                <FaDownload />
                Download Statement
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Loans;