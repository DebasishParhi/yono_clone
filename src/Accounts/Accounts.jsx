// import React from "react";
// import "./Accounts.css";
// import AccountCard from "../components/AccountCard/AccountCard";
// import accounts from "../data/accounts";

// const Accounts = () => (
//   <div className="accounts">
//     <h2>My Accounts</h2>
//     <div className="account-grid">
//       {accounts.map((acc) => (
//         <AccountCard key={acc.id} account={acc} />
//       ))}
//     </div>
//   </div>
// );

// export default Accounts;



import React from "react";
import "./Accounts.css";
import AccountCard from "../components/AccountCard/AccountCard";
import accounts from "../data/accounts";
import Transactions from "../components/Transaction/Transaction";
import transactions from "../data/transactions";

const Accounts = () => (
  <div className="accounts">
    {/* Accounts Section */}
    <h2>My Accounts</h2>
    <div className="account-grid">
      {accounts.map((acc) => (
        <AccountCard key={acc.id} account={acc} />
      ))}
    </div>

    {/* Transactions Section */}
    <h2 style={{ marginTop: "30px" }}>My Account Transactions</h2>
    <Transactions transactions={transactions} />
  </div>
);

export default Accounts;
