import React from "react";
import "./SpendAnalysis.css";

const SpendAnalysis = () => {
  return (
    <div className="analysis-container">
      <h2>Spend Analysis</h2>
      <p>Visualize your spending trends and categories.</p>

      <div className="chart-placeholder">
        <p>📊 Chart will appear here</p>
      </div>

      <div className="analysis-summary">
        <h3>Highlights</h3>
        <ul>
          <li>Top category: Groceries</li>
          <li>Monthly average spend: ₹25,000</li>
          <li>Biggest transaction: ₹12,000 (Electronics)</li>
        </ul>
      </div>
    </div>
  );
};

export default SpendAnalysis;
