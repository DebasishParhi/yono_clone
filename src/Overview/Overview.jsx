// import React, { useState } from "react";
// import {
//   FaWallet,
//   FaUniversity,
//   FaArrowUp,
//   FaArrowDown,
//   FaBell,
//   FaCreditCard,
//   FaDownload,
//   FaPiggyBank,
// } from "react-icons/fa";

// import "./Overview.css";

// const Overview = () => {
//   const [showBalance, setShowBalance] = useState(true);

//   const transactions = [
//     {
//       id: 1,
//       title: "Salary Credited",
//       amount: "+ ₹85,000",
//       type: "credit",
//       date: "12 May 2026",
//     },
//     {
//       id: 2,
//       title: "Electricity Bill",
//       amount: "- ₹2,350",
//       type: "debit",
//       date: "10 May 2026",
//     },
//     {
//       id: 3,
//       title: "UPI Transfer",
//       amount: "- ₹1,250",
//       type: "debit",
//       date: "08 May 2026",
//     },
//     {
//       id: 4,
//       title: "Interest Added",
//       amount: "+ ₹540",
//       type: "credit",
//       date: "05 May 2026",
//     },
//   ];

//   return (
//     <div className="overview-container">
//       {/* HEADER */}
//       <div className="overview-header">
//         <div>
//           <h2>Account Overview</h2>
//           <p>
//             Welcome back 👋 Track your accounts, balances, and latest
//             transactions.
//           </p>
//         </div>

//         <button
//           className="balance-toggle-btn"
//           onClick={() => setShowBalance(!showBalance)}
//         >
//           {showBalance ? "Hide Balance" : "Show Balance"}
//         </button>
//       </div>

//       {/* CARDS */}
//       <div className="overview-cards">
//         <div className="overview-card balance-card">
//           <div className="card-top">
//             <FaWallet className="card-icon" />
//             <span>Savings Account</span>
//           </div>

//           <h3>
//             {showBalance ? "₹ 1,81,902.81" : "••••••••"}
//           </h3>

//           <p>Available Balance</p>
//         </div>

//         <div className="overview-card income-card">
//           <div className="card-top">
//             <FaArrowDown className="card-icon" />
//             <span>Total Credits</span>
//           </div>

//           <h3>₹ 2,45,000</h3>
//           <p>This Month</p>
//         </div>

//         <div className="overview-card expense-card">
//           <div className="card-top">
//             <FaArrowUp className="card-icon" />
//             <span>Total Debits</span>
//           </div>

//           <h3>₹ 58,300</h3>
//           <p>This Month</p>
//         </div>

//         <div className="overview-card loan-card">
//           <div className="card-top">
//             <FaUniversity className="card-icon" />
//             <span>Loan Summary</span>
//           </div>

//           <h3>₹ 4,20,000</h3>
//           <p>Outstanding Amount</p>
//         </div>
//       </div>

//       {/* QUICK ACTIONS */}
//       <div className="quick-actions-section">
//         <h3>Quick Actions</h3>

//         <div className="quick-actions">
//           <button>
//             <FaDownload />
//             Download Statement
//           </button>

//           <button>
//             <FaCreditCard />
//             Manage Cards
//           </button>

//           <button>
//             <FaPiggyBank />
//             Open FD
//           </button>

//           <button>
//             <FaBell />
//             Alerts
//           </button>
//         </div>
//       </div>

//       {/* RECENT TRANSACTIONS */}
//       <div className="transactions-section">
//         <div className="section-header">
//           <h3>Recent Transactions</h3>

//           <button className="view-all-btn">
//             View All
//           </button>
//         </div>

//         <div className="transactions-list">
//           {transactions.map((txn) => (
//             <div className="transaction-item" key={txn.id}>
//               <div className="txn-left">
//                 <div
//                   className={`txn-icon ${
//                     txn.type === "credit"
//                       ? "credit-bg"
//                       : "debit-bg"
//                   }`}
//                 >
//                   {txn.type === "credit" ? (
//                     <FaArrowDown />
//                   ) : (
//                     <FaArrowUp />
//                   )}
//                 </div>

//                 <div>
//                   <h4>{txn.title}</h4>
//                   <p>{txn.date}</p>
//                 </div>
//               </div>

//               <div
//                 className={`txn-amount ${
//                   txn.type === "credit"
//                     ? "credit-text"
//                     : "debit-text"
//                 }`}
//               >
//                 {txn.amount}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Overview;


import React, { useState } from "react";
import {
  FaWallet,
  FaUniversity,
  FaArrowUp,
  FaArrowDown,
  FaBell,
  FaCreditCard,
  FaDownload,
  FaPiggyBank,
} from "react-icons/fa";

import "./Overview.css";

const Overview = () => {
  const [showBalance, setShowBalance] = useState(true);

  // ✅ Transactions data
  const transactions = [
    {
      id: 1,
      title: "Salary Credited",
      amount: 85000,
      type: "credit",
      date: "12 May 2026",
    },
    {
      id: 2,
      title: "Electricity Bill",
      amount: 2350,
      type: "debit",
      date: "10 May 2026",
    },
    {
      id: 3,
      title: "UPI Transfer",
      amount: 1250,
      type: "debit",
      date: "08 May 2026",
    },
    {
      id: 4,
      title: "Interest Added",
      amount: 540,
      type: "credit",
      date: "05 May 2026",
    },
  ];

  // ✅ Calculate totals dynamically
  const totalCredits = transactions
    .filter((txn) => txn.type === "credit")
    .reduce((sum, txn) => sum + txn.amount, 0);

  const totalDebits = transactions
    .filter((txn) => txn.type === "debit")
    .reduce((sum, txn) => sum + txn.amount, 0);

  const availableBalance = 181902.81; // Example static balance

  return (
    <div className="overview-container">
      {/* HEADER */}
      <div className="overview-header">
        <div>
          <h2>Account Overview</h2>
          <p>
            Welcome back 👋 Track your accounts, balances, and latest
            transactions.
          </p>
        </div>

        <button
          className="balance-toggle-btn"
          onClick={() => setShowBalance(!showBalance)}
        >
          {showBalance ? "Hide Balance" : "Show Balance"}
        </button>
      </div>

      {/* CARDS */}
      <div className="overview-cards">
        <div className="overview-card balance-card">
          <div className="card-top">
            <FaWallet className="card-icon" />
            <span>Savings Account</span>
          </div>

          <h3>{showBalance ? `₹ ${availableBalance.toLocaleString("en-IN")}` : "••••••••"}</h3>
          <p>Available Balance</p>
        </div>

        <div className="overview-card income-card">
          <div className="card-top">
            <FaArrowDown className="card-icon" />
            <span>Total Credits</span>
          </div>

          <h3>₹ {totalCredits.toLocaleString("en-IN")}</h3>
          <p>This Month</p>
        </div>

        <div className="overview-card expense-card">
          <div className="card-top">
            <FaArrowUp className="card-icon" />
            <span>Total Debits</span>
          </div>

          <h3>₹ {totalDebits.toLocaleString("en-IN")}</h3>
          <p>This Month</p>
        </div>

        <div className="overview-card loan-card">
          <div className="card-top">
            <FaUniversity className="card-icon" />
            <span>Loan Summary</span>
          </div>

          <h3>₹ 4,20,000</h3>
          <p>Outstanding Amount</p>
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div className="quick-actions-section">
        <h3>Quick Actions</h3>

        <div className="quick-actions">
          <button>
            <FaDownload />
            Download Statement
          </button>

          <button>
            <FaCreditCard />
            Manage Cards
          </button>

          <button>
            <FaPiggyBank />
            Open FD
          </button>

          <button>
            <FaBell />
            Alerts
          </button>
        </div>
      </div>

      {/* RECENT TRANSACTIONS */}
      <div className="transactions-section">
        <div className="section-header">
          <h3>Recent Transactions</h3>
          <button className="view-all-btn">View All</button>
        </div>

        <div className="transactions-list">
          {transactions.map((txn) => (
            <div className="transaction-item" key={txn.id}>
              <div className="txn-left">
                <div
                  className={`txn-icon ${
                    txn.type === "credit" ? "credit-bg" : "debit-bg"
                  }`}
                >
                  {txn.type === "credit" ? <FaArrowDown /> : <FaArrowUp />}
                </div>

                <div>
                  <h4>{txn.title}</h4>
                  <p>{txn.date}</p>
                </div>
              </div>

              <div
                className={`txn-amount ${
                  txn.type === "credit" ? "credit-text" : "debit-text"
                }`}
              >
                {txn.type === "credit"
                  ? `+ ₹${txn.amount.toLocaleString("en-IN")}`
                  : `- ₹${txn.amount.toLocaleString("en-IN")}`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Overview;
