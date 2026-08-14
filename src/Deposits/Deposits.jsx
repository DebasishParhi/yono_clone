import React, { useState } from "react";
import {
  FaPiggyBank,
  FaCalendarAlt,
  FaWallet,
  FaPlusCircle,
  FaSearch,
  FaCheckCircle,
  FaClock,
  FaUniversity,
} from "react-icons/fa";

import "./Deposits.css";

const Deposits = () => {
  const [search, setSearch] = useState("");

  const depositData = [
    {
      id: 1,
      type: "Fixed Deposit",
      amount: "₹2,50,000",
      maturity: "15 Dec 2027",
      status: "Active",
      interest: "7.2%",
    },
    {
      id: 2,
      type: "Recurring Deposit",
      amount: "₹5,000 / Month",
      maturity: "10 Aug 2026",
      status: "Running",
      interest: "6.8%",
    },
    {
      id: 3,
      type: "Tax Saver FD",
      amount: "₹1,00,000",
      maturity: "05 Jan 2030",
      status: "Locked",
      interest: "7.5%",
    },
  ];

  const filteredDeposits = depositData.filter((item) =>
    item.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="deposits-container">
      {/* HEADER */}
      <div className="deposits-header">
        <div>
          <h2>Deposits Management</h2>

          <p>
            Open and manage your fixed deposits, recurring deposits,
            maturity schedules, and interest earnings.
          </p>
        </div>

        <button className="open-deposit-btn">
          <FaPlusCircle />
          Open Deposit
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="deposit-summary">
        <div className="summary-card purple">
          <FaPiggyBank className="summary-icon" />

          <div>
            <h3>₹ 3,50,000</h3>
            <p>Total Deposits</p>
          </div>
        </div>

        <div className="summary-card blue">
          <FaWallet className="summary-icon" />

          <div>
            <h3>₹ 28,500</h3>
            <p>Interest Earned</p>
          </div>
        </div>

        <div className="summary-card green">
          <FaCalendarAlt className="summary-icon" />

          <div>
            <h3>3 Deposits</h3>
            <p>Active Plans</p>
          </div>
        </div>

        <div className="summary-card orange">
          <FaUniversity className="summary-icon" />

          <div>
            <h3>7.5%</h3>
            <p>Highest Interest</p>
          </div>
        </div>
      </div>

      {/* SEARCH */}
      <div className="search-box">
        <FaSearch />

        <input
          type="text"
          placeholder="Search deposits..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* DEPOSIT LIST */}
      <div className="deposit-list">
        {filteredDeposits.map((deposit) => (
          <div className="deposit-card" key={deposit.id}>
            <div className="deposit-top">
              <div>
                <h3>{deposit.type}</h3>
                <p>Interest Rate: {deposit.interest}</p>
              </div>

              <span
                className={`status ${
                  deposit.status === "Active"
                    ? "active"
                    : deposit.status === "Running"
                    ? "running"
                    : "locked"
                }`}
              >
                {deposit.status === "Active" && <FaCheckCircle />}
                {deposit.status === "Running" && <FaClock />}
                {deposit.status === "Locked" && <FaLockIcon />}

                {deposit.status}
              </span>
            </div>

            <div className="deposit-details">
              <div>
                <span>Deposit Amount</span>
                <h4>{deposit.amount}</h4>
              </div>

              <div>
                <span>Maturity Date</span>
                <h4>{deposit.maturity}</h4>
              </div>
            </div>

            <div className="deposit-actions">
              <button>View Details</button>
              <button className="secondary-btn">
                Download Receipt
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* LOCK ICON COMPONENT */
const FaLockIcon = () => (
  <span style={{ marginRight: "5px" }}>🔒</span>
);

export default Deposits;