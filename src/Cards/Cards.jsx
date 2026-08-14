import React, { useState } from "react";
import {
  FaCreditCard,
  FaLock,
  FaUnlock,
  FaEye,
  FaEyeSlash,
  FaDownload,
  FaPlusCircle,
  FaBell,
  FaShieldAlt,
  FaExchangeAlt,
} from "react-icons/fa";

import "./Cards.css";

const Cards = () => {
  const [showNumber, setShowNumber] = useState(false);

  const cardsData = [
    {
      id: 1,
      type: "Visa Platinum",
      holder: "Debabrat Das",
      number: "4587 2356 9876 4521",
      expiry: "08/29",
      balance: "₹1,25,000",
      status: "Active",
      color: "purple-card",
    },
    {
      id: 2,
      type: "Master Debit Card",
      holder: "Debabrata Das",
      number: "5236 4589 7854 2365",
      expiry: "12/27",
      balance: "₹48,500",
      status: "Blocked",
      color: "blue-card",
    },
  ];

  return (
    <div className="cards-container">
      {/* HEADER */}
      <div className="cards-header">
        <div>
          <h2>Cards Management</h2>

          <p>
            Manage your debit and credit cards, track balances,
            set limits, and control security settings.
          </p>
        </div>

        <button className="add-card-btn">
          <FaPlusCircle />
          Add New Card
        </button>
      </div>

      {/* SUMMARY */}
      <div className="cards-summary">
        <div className="summary-card purple">
          <FaCreditCard className="summary-icon" />

          <div>
            <h3>2 Cards</h3>
            <p>Total Active Cards</p>
          </div>
        </div>

        <div className="summary-card blue">
          <FaShieldAlt className="summary-icon" />

          <div>
            <h3>100%</h3>
            <p>Secure Transactions</p>
          </div>
        </div>

        <div className="summary-card green">
          <FaExchangeAlt className="summary-icon" />

          <div>
            <h3>₹1,73,500</h3>
            <p>Total Available Balance</p>
          </div>
        </div>

        <div className="summary-card orange">
          <FaBell className="summary-icon" />

          <div>
            <h3>4 Alerts</h3>
            <p>Card Notifications</p>
          </div>
        </div>
      </div>

      {/* CARD LIST */}
      <div className="cards-grid">
        {cardsData.map((card) => (
          <div className="card-wrapper" key={card.id}>
            {/* CARD UI */}
            <div className={`bank-card ${card.color}`}>
              <div className="card-top">
                <span>{card.type}</span>

                <FaCreditCard className="card-chip" />
              </div>

              <div className="card-number">
                {showNumber
                  ? card.number
                  : "•••• •••• •••• ••••"}
              </div>

              <div className="card-bottom">
                <div>
                  <small>Card Holder</small>
                  <h4>{card.holder}</h4>
                </div>

                <div>
                  <small>Expiry</small>
                  <h4>{card.expiry}</h4>
                </div>
              </div>
            </div>

            {/* DETAILS */}
            <div className="card-details">
              <div className="detail-item">
                <span>Available Balance</span>
                <h3>{card.balance}</h3>
              </div>

              <div className="detail-item">
                <span>Status</span>

                <h3
                  className={
                    card.status === "Active"
                      ? "active"
                      : "blocked"
                  }
                >
                  {card.status}
                </h3>
              </div>

              {/* ACTIONS */}
              <div className="card-actions">
                <button
                  onClick={() =>
                    setShowNumber(!showNumber)
                  }
                >
                  {showNumber ? (
                    <>
                      <FaEyeSlash />
                      Hide Number
                    </>
                  ) : (
                    <>
                      <FaEye />
                      Show Number
                    </>
                  )}
                </button>

                <button className="secondary-btn">
                  <FaDownload />
                  Statement
                </button>

                <button
                  className={
                    card.status === "Active"
                      ? "danger-btn"
                      : "success-btn"
                  }
                >
                  {card.status === "Active" ? (
                    <>
                      <FaLock />
                      Block Card
                    </>
                  ) : (
                    <>
                      <FaUnlock />
                      Unblock Card
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cards;