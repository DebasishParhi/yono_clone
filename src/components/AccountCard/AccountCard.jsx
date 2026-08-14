// import React, { useState } from "react";
// import "./AccountCard.css";
// import { FaEye, FaEyeSlash } from "react-icons/fa";

// const AccountCard = ({ account }) => {
//   const [showNumber, setShowNumber] = useState(false);

//   const toggleNumber = () => setShowNumber(!showNumber);

//   const maskedNumber = showNumber
//     ? account.number
//     : "XXXXXXX" + account.number.slice(-4);

//   return (
//     <div className="account-card">
//       <div className="account-left">
//         <h3>{account.type}</h3>
//         <div className="account-number-display">
//           <span>{maskedNumber}</span>
//           <button className="eye-btn" onClick={toggleNumber}>
//             {showNumber ? <FaEyeSlash /> : <FaEye />}
//           </button>
//         </div>
//       </div>

//       <div className="account-right">
//         <button className="manage-btn">Manage Account</button>
//       </div>
//     </div>
//   );
// };

// export default AccountCard;


// import React, { useState } from "react";
// import "./AccountCard.css";
// import { FaEye, FaEyeSlash } from "react-icons/fa";

// const AccountCard = ({ account }) => {
//   const [showNumber, setShowNumber] = useState(false);

//   const toggleNumber = () => setShowNumber(!showNumber);

//   const maskedNumber = showNumber
//     ? account.number || "xxxxxxxxxxxx832"
//     : "XXXXXXX" + (account.number ? account.number.slice(-4) : "832");

//   return (
//     <div className="account-card">
//       <div className="account-left">
//         <h3>{account.type || "Savings Account"}</h3>
//         <div className="account-number-display">
//           <span>{maskedNumber}</span>
//           <button className="eye-btn" onClick={toggleNumber}>
//             {showNumber ? <FaEyeSlash /> : <FaEye />}
//           </button>
//         </div>
//       </div>

//       <div className="account-right">
//         <button className="manage-btn">Manage Account</button>
//       </div>
//     </div>
//   );
// };

// export default AccountCard;


import React, { useState } from "react";
import "./AccountCard.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const AccountCard = ({ account }) => {
  const [showNumber, setShowNumber] = useState(false);

  const toggleNumber = () => setShowNumber(!showNumber);

  const maskedNumber = showNumber
    ? account.number || "34087493832"
    : "XXXXXXX" + (account.number ? account.number.slice(-4) : "832");

  return (
    <div className="account-card">
      <div className="account-left">
        <h3>{account.type || "Savings Account"}</h3>
        <div className="account-number-display">
          <span>{maskedNumber}</span>
          <button className="eye-btn" onClick={toggleNumber}>
            {showNumber ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
      </div>

      <div className="account-right">
        <button className="manage-btn">Manage Account</button>
      </div>
    </div>
  );
};

export default AccountCard;
