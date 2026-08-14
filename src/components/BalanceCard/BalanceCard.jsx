// // import React, { useState } from "react";
// // import "./BalanceCard.css";
// // import { FaTimes } from "react-icons/fa";

// // const BalanceCard = ({ account }) => {
// //   const [showModal, setShowModal] = useState(false);

// //   return (
// //     <div className="summary-container">
// //       {/* LEFT SIDE: ACCOUNT INFO */}
// //       <div className="summary-left">
// //         <div className="summary-row">
// //           <div>
// //             <h4>Account Description</h4>
// //             <p>{account.description || "DIGITAL SAVING BANK -IND-INR"}</p>
// //           </div>
// //           <div>
// //             <h4>Currency</h4>
// //             <p>{account.currency || "Rupees"}</p>
// //           </div>
// //         </div>

// //         <div className="summary-row">
// //           <div>
// //             <h4>Mode of Operation</h4>
// //             <p>{account.mode || "Single"}</p>
// //           </div>
// //           <div>
// //             <h4>Rate of Interest</h4>
// //             <p>{account.interestRate || "2.50%"}</p>
// //           </div>
// //         </div>

// //         <div className="summary-row">
// //           <div>
// //             <h4>Account Type</h4>
// //             <p>{account.type || "Savings Account"}</p>
// //           </div>
// //           <div>
// //             <h4>Account Number</h4>
// //             <p>{account.number || "XXXXXXX6351"}</p>
// //           </div>
// //         </div>

// //         <button className="view-details-btn" onClick={() => setShowModal(true)}>
// //           View Details
// //         </button>
// //       </div>

// //       {/* RIGHT SIDE: BALANCE INFO */}
// //       <div className="summary-right">
// //         <div className="balance-box">
// //           <div className="balance-item">
// //             <span>Available Balance</span>
// //             <strong>{account.availableBalance || "₹89,055.12"}</strong>
// //           </div>
// //           <div className="balance-item">
// //             <span>Hold/Lien Amount</span>
// //             <strong>{account.lien || "₹0.00"}</strong>
// //           </div>
// //           <div className="balance-item">
// //             <span>Uncleared Balance</span>
// //             <strong>{account.uncleared || "₹0.00"}</strong>
// //           </div>
// //           <div className="balance-item">
// //             <span>MOD Balance</span>
// //             <strong>{account.modBalance || "₹0.00"}</strong>
// //           </div>
// //         </div>
// //       </div>

// //       {/* MODAL */}
// //       {showModal && (
// //         <div className="modal-overlay" onClick={() => setShowModal(false)}>
// //           <div className="modal-content slide-up" onClick={(e) => e.stopPropagation()}>
// //             <div className="modal-header">
// //               <h3>Account Details</h3>
// //               <button className="close-btn" onClick={() => setShowModal(false)}>
// //                 <FaTimes />
// //               </button>
// //             </div>
// //             <ul>
// //               <li><strong>Branch Name:</strong> {account.branch || "JALESWAR, BALASORE"}</li>
// //               <li><strong>Branch Code:</strong> {account.branchCode || "6081"}</li>
// //               <li><strong>Account Number:</strong> {account.number || "XXXXXXX6351"}</li>
// //               <li><strong>IFSC:</strong> {account.ifsc || "SBIN0006081"}</li>
// //               <li><strong>MICR:</strong> {account.micr || "756002519"}</li>
// //               <li><strong>Nominee:</strong> {account.nominee || "Rajib Sahoo"}</li>
// //               <li><strong>Branch Email:</strong> {account.branchEmail || "sbi.06081@sbi.co.in"}</li>
// //               <li><strong>Branch Phone:</strong> {account.branchPhone || "8984501583"}</li>
// //               <li><strong>Account Open Date:</strong> {account.openDate || "19/01/2022"}</li>
// //             </ul>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default BalanceCard;


// import React, { useState } from "react";
// import "./BalanceCard.css";
// import { FaTimes } from "react-icons/fa";

// const BalanceCard = ({ account }) => {
//   const [showModal, setShowModal] = useState(false);

//   return (
//     <div className="summary-container">
//       {/* LEFT SIDE: ACCOUNT INFO */}
//       <div className="summary-left">
//         <div className="summary-row">
//           <div>
//             <h4>Account Description</h4>
//             <p>{account.description || "Digital Savings Bank - IND - INR"}</p>
//           </div>
//           <div>
//             <h4>Currency</h4>
//             <p>{account.currency || "Rupees"}</p>
//           </div>
//         </div>

//         <div className="summary-row">
//           <div>
//             <h4>Mode of Operation</h4>
//             <p>{account.mode || "Single"}</p>
//           </div>
//           <div>
//             <h4>Rate of Interest</h4>
//             <p>{account.interestRate || "2.50% p.a."}</p>
//           </div>
//         </div>

//         <div className="summary-row">
//           <div>
//             <h4>Account Type</h4>
//             <p>{account.type || "Savings Account"}</p>
//           </div>
//           <div>
//             <h4>Account Number</h4>
//             <p>{account.number || "XXXXXXX832"}</p>
//           </div>
//         </div>

//         <button className="view-details-btn" onClick={() => setShowModal(true)}>
//           View Details
//         </button>
//       </div>

//       {/* RIGHT SIDE: BALANCE INFO */}
//       <div className="summary-right">
//         <div className="balance-box">
//           <div className="balance-item">
//             <span>Available Balance</span>
//             <strong>{account.availableBalance || "₹26.33"}</strong>
//           </div>
//           <div className="balance-item">
//             <span>Hold/Lien Amount</span>
//             <strong>{account.lien || "₹0.00"}</strong>
//           </div>
//           <div className="balance-item">
//             <span>Uncleared Balance</span>
//             <strong>{account.uncleared || "₹0.00"}</strong>
//           </div>
//           <div className="balance-item">
//             <span>MOD Balance</span>
//             <strong>{account.modBalance || "₹0.00"}</strong>
//           </div>
//         </div>
//       </div>

//       {/* MODAL */}
//       {showModal && (
//         <div className="modal-overlay" onClick={() => setShowModal(false)}>
//           <div
//             className="modal-content slide-up"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="modal-header">
//               <h3>Account Details</h3>
//               <button className="close-btn" onClick={() => setShowModal(false)}>
//                 <FaTimes />
//               </button>
//             </div>
//             <ul>
//               <li>
//                 <strong>Branch Name:</strong> {account.branch || "Jagatsinghapur"}
//               </li>
//               <li>
//                 <strong>Branch Code:</strong> {account.branchCode || "13572"}
//               </li>
//               <li>
//                 <strong>Account Number:</strong> {account.number || "XXXXXXX832"}
//               </li>
//               <li>
//                 <strong>IFSC:</strong> {account.ifsc || "SBIN0013572"}
//               </li>
//               <li>
//                 <strong>CIF No:</strong> {account.cif || "XXXXXXXXXXX310"}
//               </li>
//               <li>
//                 <strong>Nominee:</strong> {account.nominee || "Not Registered"}
//               </li>
//               <li>
//                 <strong>Branch Email:</strong> {account.branchEmail || "branch@sbi.co.in"}
//               </li>
//               <li>
//                 <strong>Branch Phone:</strong> {account.branchPhone || "N/A"}
//               </li>
//               <li>
//                 <strong>Account Open Date:</strong> {account.openDate || "01/08/2025"}
//               </li>
//             </ul>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default BalanceCard;


// import React, { useState } from "react";
// import "./BalanceCard.css";
// import { FaTimes } from "react-icons/fa";

// const BalanceCard = ({ account }) => {
//   const [showModal, setShowModal] = useState(false);

//   return (
//     <div className="summary-container">
//       {/* LEFT SIDE: ACCOUNT INFO */}
//       <div className="summary-left">
//         <div className="summary-row">
//           <div>
//             <h4>Account Description</h4>
//             <p>{account.description || "Savings Bank Account - IND - INR"}</p>
//           </div>
//           <div>
//             <h4>Currency</h4>
//             <p>{account.currency || "Rupees"}</p>
//           </div>
//         </div>

//         <div className="summary-row">
//           <div>
//             <h4>Mode of Operation</h4>
//             <p>{account.mode || "Single"}</p>
//           </div>
//           <div>
//             <h4>Rate of Interest</h4>
//             <p>{account.interestRate || "2.50% p.a."}</p>
//           </div>
//         </div>

//         <div className="summary-row">
//           <div>
//             <h4>Account Type</h4>
//             <p>{account.type || "Savings Account"}</p>
//           </div>
//           <div>
//             <h4>Account Number</h4>
//             <p>{account.number || "XXXXXXX832"}</p>
//           </div>
//         </div>

//         <button className="view-details-btn" onClick={() => setShowModal(true)}>
//           View Details
//         </button>
//       </div>

//       {/* RIGHT SIDE: BALANCE INFO */}
//       <div className="summary-right">
//         <div className="balance-box">
//           <div className="balance-item">
//             <span>Available Balance</span>
//             <strong>{account.availableBalance || "₹26.33"}</strong>
//           </div>
//           <div className="balance-item">
//             <span>Hold/Lien Amount</span>
//             <strong>{account.lien || "₹0.00"}</strong>
//           </div>
//           <div className="balance-item">
//             <span>Uncleared Balance</span>
//             <strong>{account.uncleared || "₹0.00"}</strong>
//           </div>
//           <div className="balance-item">
//             <span>MOD Balance</span>
//             <strong>{account.modBalance || "₹0.00"}</strong>
//           </div>
//         </div>
//       </div>

//       {/* MODAL */}
//       {showModal && (
//         <div className="modal-overlay" onClick={() => setShowModal(false)}>
//           <div className="modal-content slide-up" onClick={(e) => e.stopPropagation()}>
//             <div className="modal-header">
//               <h3>Account Details</h3>
//               <button className="close-btn" onClick={() => setShowModal(false)}>
//                 <FaTimes />
//               </button>
//             </div>
//             <ul>
//               <li><strong>Branch Name:</strong> {account.branch || "Jagatsinghapur"}</li>
//               <li><strong>Branch Code:</strong> {account.branchCode || "13572"}</li>
//               <li><strong>Account Number:</strong> {account.number || "XXXXXXX832"}</li>
//               <li><strong>IFSC:</strong> {account.ifsc || "SBIN0013572"}</li>
//               <li><strong>CIF No:</strong> {account.cif || "XXXXXXXXXXX310"}</li>
//               <li><strong>Nominee:</strong> {account.nominee || "Not Registered"}</li>
//               <li><strong>Branch Email:</strong> {account.branchEmail || "branch@sbi.co.in"}</li>
//               <li><strong>Branch Phone:</strong> {account.branchPhone || "N/A"}</li>
//               <li><strong>Account Open Date:</strong> {account.openDate || "01/08/2025"}</li>
//             </ul>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default BalanceCard;


import React, { useState } from "react";
import "./BalanceCard.css";
import { FaTimes } from "react-icons/fa";

const BalanceCard = ({ account }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="summary-container">
      {/* LEFT SIDE: ACCOUNT INFO */}
      <div className="summary-left">
        <div className="summary-row">
          <div>
            <h4>Account Description</h4>
            <p>{account.description || "Savings Bank Account - IND - INR"}</p>
          </div>
          <div>
            <h4>Currency</h4>
            <p>{account.currency || "Rupees"}</p>
          </div>
        </div>

        <div className="summary-row">
          <div>
            <h4>Mode of Operation</h4>
            <p>{account.mode || "Single"}</p>
          </div>
          <div>
            <h4>Rate of Interest</h4>
            <p>{account.interestRate || "2.50% p.a."}</p>
          </div>
        </div>

        <div className="summary-row">
          <div>
            <h4>Account Type</h4>
            <p>{account.type || "Savings Account"}</p>
          </div>
          <div>
            <h4>Account Number</h4>
            <p>{account.number || "34087493832"}</p>
          </div>
        </div>

        <button className="view-details-btn" onClick={() => setShowModal(true)}>
          View Details
        </button>
      </div>

      {/* RIGHT SIDE: BALANCE INFO */}
      <div className="summary-right">
        <div className="balance-box">
          <div className="balance-item">
            <span>Available Balance</span>
            <strong>{account.availableBalance || "₹26.33"}</strong>
          </div>
          <div className="balance-item">
            <span>Hold/Lien Amount</span>
            <strong>{account.lien || "₹0.00"}</strong>
          </div>
          <div className="balance-item">
            <span>Uncleared Balance</span>
            <strong>{account.uncleared || "₹0.00"}</strong>
          </div>
          <div className="balance-item">
            <span>MOD Balance</span>
            <strong>{account.modBalance || "₹0.00"}</strong>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div
            className="modal-content slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3>Account Details</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>
                <FaTimes />
              </button>
            </div>
            <ul>
              <li><strong>Account Holder:</strong> {account.holderName || "Shri Debabrata Das"}</li>
              <li><strong>Branch Name:</strong> {account.branch || "Jagatsinghapur"}</li>
              <li><strong>Branch Code:</strong> {account.branchCode || "13572"}</li>
              <li><strong>Account Number:</strong> {account.number || "34087493832"}</li>
              <li><strong>IFSC:</strong> {account.ifsc || "SBIN0013572"}</li>
              <li><strong>CIF No:</strong> {account.cif || "87599537310"}</li>
              <li><strong>Nominee:</strong> {account.nominee || "Not Registered"}</li>
              <li><strong>Branch Email:</strong> {account.branchEmail || "branch@sbi.co.in"}</li>
              <li><strong>Branch Phone:</strong> {account.branchPhone || "N/A"}</li>
              <li><strong>Account Open Date:</strong> {account.openDate || "01/08/2025"}</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default BalanceCard;
