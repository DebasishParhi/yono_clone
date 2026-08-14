import React, { useState } from "react";
import {
  FaPaperPlane,
  FaUserFriends,
  FaUniversity,
  FaMobileAlt,
  FaCalendarAlt,
  FaBolt,
  FaPlus,
  FaArrowRight,
  FaSearch,
  FaBell,
} from "react-icons/fa";

import "./Payments.css";

const Payments = () => {
  const [amount, setAmount] = useState("");
  const [receiver, setReceiver] = useState("");

  const recentTransactions = [
    {
      id: 1,
      name: "Rahul Sharma",
      amount: "₹5,000",
      date: "12 May 2026",
      status: "Success",
    },
    {
      id: 2,
      name: "Electricity Bill",
      amount: "₹2,350",
      date: "10 May 2026",
      status: "Paid",
    },
    {
      id: 3,
      name: "Netflix Subscription",
      amount: "₹649",
      date: "08 May 2026",
      status: "Auto Debit",
    },
  ];

  const handleTransfer = () => {
    if (!receiver || !amount) {
      alert("Please enter receiver and amount");
      return;
    }

    alert(`₹${amount} transferred successfully to ${receiver}`);
    setReceiver("");
    setAmount("");
  };

  return (
    <div className="payments-container">
      {/* HEADER */}
      <div className="payments-header">
        <div>
          <h2>Payments & Transfers</h2>
          <p>
            Send money, pay bills, manage beneficiaries and monitor
            transactions securely.
          </p>
        </div>

        <button className="notification-btn">
          <FaBell />
        </button>
      </div>

      {/* QUICK ACTIONS */}
      <div className="payment-actions">
        <div className="action-card">
          <FaPaperPlane className="action-icon" />
          <span>Quick Transfer</span>
        </div>

        <div className="action-card">
          <FaUserFriends className="action-icon" />
          <span>Manage Payee</span>
        </div>

        <div className="action-card">
          <FaUniversity className="action-icon" />
          <span>Bank Transfer</span>
        </div>

        <div className="action-card">
          <FaMobileAlt className="action-icon" />
          <span>Mobile Recharge</span>
        </div>

        <div className="action-card">
          <FaCalendarAlt className="action-icon" />
          <span>Schedule Payment</span>
        </div>

        <div className="action-card">
          <FaBolt className="action-icon" />
          <span>Bill Payments</span>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="payments-grid">
        {/* SEND MONEY */}
        <div className="send-money-card">
          <div className="card-header">
            <h3>Send Money</h3>
            <button>
              <FaPlus />
            </button>
          </div>

          <div className="input-group">
            <label>Receiver Name</label>

            <input
              type="text"
              placeholder="Enter receiver name"
              value={receiver}
              onChange={(e) => setReceiver(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Amount</label>

            <input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <button className="transfer-btn" onClick={handleTransfer}>
            Send Money
            <FaArrowRight />
          </button>
        </div>

        {/* PAYMENT SUMMARY */}
        <div className="summary-card">
          <h3>Payment Summary</h3>

          <div className="summary-item">
            <span>Total Sent</span>
            <strong>₹1,25,000</strong>
          </div>

          <div className="summary-item">
            <span>Bill Payments</span>
            <strong>₹18,300</strong>
          </div>

          <div className="summary-item">
            <span>Pending Transfers</span>
            <strong>03</strong>
          </div>

          <div className="summary-item">
            <span>Scheduled Payments</span>
            <strong>05</strong>
          </div>
        </div>
      </div>

      {/* RECENT TRANSACTIONS */}
      <div className="recent-transactions">
        <div className="section-top">
          <h3>Recent Payments</h3>

          <div className="search-box">
            <FaSearch />
            <input type="text" placeholder="Search transactions..." />
          </div>
        </div>

        <div className="transaction-table">
          <table>
            <thead>
              <tr>
                <th>Receiver</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentTransactions.map((txn) => (
                <tr key={txn.id}>
                  <td>{txn.name}</td>
                  <td>{txn.amount}</td>
                  <td>{txn.date}</td>
                  <td>
                    <span className="status">
                      {txn.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Payments;