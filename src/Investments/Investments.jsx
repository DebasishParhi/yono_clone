import React, { useState } from "react";
import {
  FaChartLine,
  FaWallet,
  FaPiggyBank,
  FaUniversity,
  FaArrowUp,
  FaSearch,
  FaDownload,
  FaPlusCircle,
  FaEye,
} from "react-icons/fa";

import "./Investments.css";

const Investments = () => {
  const [search, setSearch] = useState("");

  const investmentData = [
    {
      id: 1,
      name: "SBI Mutual Fund",
      type: "Mutual Fund",
      invested: "₹1,50,000",
      current: "₹1,92,500",
      returns: "+28.3%",
      status: "Growing",
    },
    {
      id: 2,
      name: "Government Bonds",
      type: "Bond",
      invested: "₹80,000",
      current: "₹91,200",
      returns: "+14%",
      status: "Stable",
    },
    {
      id: 3,
      name: "Equity Portfolio",
      type: "Stocks",
      invested: "₹2,00,000",
      current: "₹2,65,000",
      returns: "+32.5%",
      status: "High Growth",
    },
  ];

  const filteredInvestments = investmentData.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="investments-container">
      {/* HEADER */}
      <div className="investments-header">
        <div>
          <h2>Investment Portfolio</h2>

          <p>
            Track your mutual funds, stocks, bonds, returns,
            and portfolio performance in real time.
          </p>
        </div>

        <button className="invest-btn">
          <FaPlusCircle />
          New Investment
        </button>
      </div>

      {/* SUMMARY */}
      <div className="investment-summary">
        <div className="summary-card purple">
          <FaWallet className="summary-icon" />

          <div>
            <h3>₹5,48,700</h3>
            <p>Total Portfolio Value</p>
          </div>
        </div>

        <div className="summary-card green">
          <FaArrowUp className="summary-icon" />

          <div>
            <h3>+24.8%</h3>
            <p>Total Returns</p>
          </div>
        </div>

        <div className="summary-card blue">
          <FaPiggyBank className="summary-icon" />

          <div>
            <h3>₹4,30,000</h3>
            <p>Total Invested</p>
          </div>
        </div>

        <div className="summary-card orange">
          <FaUniversity className="summary-icon" />

          <div>
            <h3>12 Funds</h3>
            <p>Active Investments</p>
          </div>
        </div>
      </div>

      {/* SEARCH */}
      <div className="search-box">
        <FaSearch />

        <input
          type="text"
          placeholder="Search investments..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* INVESTMENT LIST */}
      <div className="investment-list">
        {filteredInvestments.map((investment) => (
          <div className="investment-card" key={investment.id}>
            <div className="investment-top">
              <div className="investment-title">
                <div className="investment-icon">
                  <FaChartLine />
                </div>

                <div>
                  <h3>{investment.name}</h3>
                  <p>{investment.type}</p>
                </div>
              </div>

              <span className="status">
                {investment.status}
              </span>
            </div>

            <div className="investment-details">
              <div>
                <span>Invested Amount</span>
                <h4>{investment.invested}</h4>
              </div>

              <div>
                <span>Current Value</span>
                <h4>{investment.current}</h4>
              </div>

              <div>
                <span>Returns</span>
                <h4 className="returns">
                  {investment.returns}
                </h4>
              </div>
            </div>

            {/* PROGRESS */}
            <div className="progress-section">
              <div className="progress-top">
                <span>Growth Progress</span>
                <span>78%</span>
              </div>

              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
            </div>

            {/* ACTIONS */}
            <div className="investment-actions">
              <button>
                <FaEye />
                View Details
              </button>

              <button className="secondary-btn">
                <FaDownload />
                Download Report
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Investments;