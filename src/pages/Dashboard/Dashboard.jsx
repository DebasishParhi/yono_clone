import React, { useState } from "react";

import Header from "../../components/Header/Header";
import Sidebar from "../../Sidebar/Sidebar";
import Tabs from "../../Tabs/Tabs";
import BalanceCard from "../../components/BalanceCard/BalanceCard";
import Transaction from "../../components/Transaction/Transaction";
import Statements from "../../components/Statements/Statements";
import SpendAnalysis from "../../components/SpendAnalysis/SpendAnalysis";

import accountsData from "../../data/accounts";
import Footer from "../../components/Footer/Footer";
import TopHeader from "../../components/TopHeader/TopHeader";

import Overview from "../../Overview/Overview";
import Accounts from "../../Accounts/Accounts";
import Payments from "../../Payments/Payments";
import Deposits from "../../Deposits/Deposits";
import Loans from "../../Loans/Loans";
import Cards from "../../Cards/Cards";
import Investments from "../../Investments/Investments";
import Insurance from "../../Insurance/Insurance";
import Services from "../../Services/Services";

import "./Dashboard.css";

const Dashboard = () => {
  /* SELECTED ACCOUNT */
  const [selected, setSelected] = useState(accountsData[0]);

  /* ACTIVE TAB */
  const [activeTab, setActiveTab] = useState("summary");

  /* ACCOUNT NUMBER VISIBILITY */
  const [showAccount, setShowAccount] = useState(false);

  return (
    <div className="dashboard">
      {/* TOP HEADER */}
      <TopHeader />

      {/* MAIN HEADER */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* DASHBOARD BODY */}
      <div className="dashboard-body">
        {/* SIDEBAR */}
        <Sidebar
          accounts={accountsData}
          selected={selected}
          setSelected={setSelected}
        />

        {/* MAIN CONTENT */}
        <div className="main-content">
          {/* ACCOUNT HEADER */}
          <div className="account-header">
            <div className="account-title">
              <div>
                <h2>{selected.type}</h2>
                <p>
                  {showAccount ? selected.number : "XXXXXXXXXXXX"}
                  <i
                    className={`fas ${showAccount ? "fa-eye-slash" : "fa-eye"} eye-icon`}
                    onClick={() => setShowAccount(!showAccount)}
                  ></i>
                </p>
              </div>
            </div>
            <button className="manage-btn">Manage Account</button>
          </div>

          {/* TABS */}
          <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

          {/* ACCOUNT SUMMARY */}
          {activeTab === "summary" && <BalanceCard account={selected} />}

          {/* TRANSACTIONS */}
          {activeTab === "transactions" && <Transaction />}

          {/* STATEMENTS */}
          {activeTab === "statements" && <Statements />}

          {/* SPEND ANALYSIS */}
          {activeTab === "analysis" && <SpendAnalysis />}

          {/* NEW COMPONENTS */}
          {activeTab === "overview" && <Overview />}
          {activeTab === "accounts" && <Accounts />}
          {activeTab === "payments" && <Payments />}
          {activeTab === "deposits" && <Deposits />}
          {activeTab === "loans" && <Loans />}
          {activeTab === "cards" && <Cards />}
          {activeTab === "investments" && <Investments />}
          {activeTab === "insurance" && <Insurance />}
          {activeTab === "services" && <Services />}
        </div>
      </div>

      {/* FOOTER SECTION */}
      <Footer />
    </div>
  );
};

export default Dashboard;
