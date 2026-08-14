import React, { useState } from "react";
import "./Sidebar.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa6";

const Sidebar = ({ accounts = [], selected, setSelected }) => {
  const [visibleAccount, setVisibleAccount] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const toggleVisibility = (id) => {
    setVisibleAccount(visibleAccount === id ? null : id);
  };

  const filteredAccounts = accounts.filter(
    (acc) =>
      acc.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      acc.number.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="sidebar">

      <input
        type="text"
        placeholder="Search accounts..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      <h3 className="sidebar-heading">Savings Account</h3>

      {filteredAccounts.length > 0 ? (
        <>
          {filteredAccounts.map((acc) => {
            const isVisible = visibleAccount === acc.id;

            const maskedNumber = isVisible
              ? acc.number
              : "XXXXXXX" + acc.number.slice(-4);

            return (
              <div
                key={acc.id}
                className={`account-box ${
                  selected?.id === acc.id ? "active" : ""
                }`}
                onClick={() => setSelected(acc)}
              >
                <div className="account-left">
                  <p>A/C Number</p>

                  <h4>{maskedNumber}</h4>
                </div>

                <button
                  className="eye-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleVisibility(acc.id);
                  }}
                >
                  {isVisible ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            );
          })}

          <div className="apply-card">
            <span>Apply for a new Savings Account</span>
            <FaArrowRight className="arrow-icon" />
          </div>

          <div className="apply-card">
            <span>Apply for Joint Savings Account</span>
            <FaArrowRight className="arrow-icon" />
          </div>

          <h3 className="sidebar-heading current-title">
            Current Account
          </h3>

          <div className="apply-card">
            <span>Apply for a new Current Account</span>
            <FaArrowRight className="arrow-icon" />
          </div>
        </>
      ) : (
        <p className="no-results">No accounts found</p>
      )}
    </div>
  );
};

export default Sidebar;