import React from "react";
import "./Tabs.css";

const Tabs = ({ activeTab, setActiveTab }) => {
  return (
    <div className="tabs">
      {/* ACCOUNT SUMMARY */}
      <span
        className={activeTab === "summary" ? "active-tab" : ""}
        onClick={() => setActiveTab("summary")}
      >
        Account Summary
      </span>

      {/* TRANSACTIONS */}
      <span
        className={activeTab === "transactions" ? "active-tab" : ""}
        onClick={() => setActiveTab("transactions")}
      >
        Transactions
      </span>

      {/* STATEMENTS */}
      <span
        className={activeTab === "statements" ? "active-tab" : ""}
        onClick={() => setActiveTab("statements")}
      >
        Statements
      </span>

      {/* SPEND ANALYSIS */}
      <span
        className={activeTab === "analysis" ? "active-tab" : ""}
        onClick={() => setActiveTab("analysis")}
      >
        Spend Analysis
      </span>
    </div>
  );
};

export default Tabs;
