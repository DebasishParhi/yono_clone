// // // import React, { useState } from "react";
// // // import "./Transaction.css";
// // // import statementData from "../../data/transactions";
// // // import jsPDF from "jspdf";
// // // import autoTable from "jspdf-autotable";

// // // const Transaction = () => {
// // //   const [currentPage, setCurrentPage] = useState(1);
// // //   const rowsPerPage = 10;
// // //   const totalPages = Math.ceil(statementData.transactions.length / rowsPerPage);

// // //   const indexOfLastRow = currentPage * rowsPerPage;
// // //   const indexOfFirstRow = indexOfLastRow - rowsPerPage;
// // //   const currentRows = statementData.transactions.slice(indexOfFirstRow, indexOfLastRow);

// // //   const handlePageChange = (page) => setCurrentPage(page);

// // //   // ✅ PDF generation with full-width columns
// // //   const downloadPDF = () => {
// // //     const doc = new jsPDF("l", "mm", "a4"); // landscape for full width

// // //     // Header
// // //     doc.setFontSize(16);
// // //     doc.setTextColor(0, 51, 102);
// // //     doc.text("STATE BANK OF INDIA", 14, 15);
// // //     doc.setFontSize(13);
// // //     doc.text("Statement of Account", 14, 22);

// // //     // Account Info
// // //     doc.setFontSize(10);
// // //     doc.setTextColor(0, 0, 0);
// // //     doc.text(`Customer: ${statementData.customer.name}`, 14, 32);
// // //     doc.text(`Account No: ${statementData.account.number}`, 14, 38);
// // //     doc.text(`Branch: ${statementData.account.branch}`, 14, 44);
// // //     doc.text(`IFSC: ${statementData.account.ifsc}`, 14, 50);
// // //     doc.text(`Statement Date: ${statementData.statementDate}`, 14, 56);
// // //     doc.text(`Period: ${statementData.period}`, 14, 62);

// // //     // Table Columns
// // //     const tableColumn = [
// // //       "Date",
// // //       "Value Date",
// // //       "Remarks",
// // //       "Ref No.",
// // //       "Branch",
// // //       "Debit (₹)",
// // //       "Credit (₹)",
// // //       "Balance (₹)",
// // //     ];

// // //     const tableRows = statementData.transactions.map((item) => [
// // //       item.date,
// // //       item.valueDate,
// // //       item.remarks,
// // //       item.refNo,
// // //       item.branch,
// // //       item.debit > 0 ? item.debit.toLocaleString("en-IN") : "-",
// // //       item.credit > 0 ? item.credit.toLocaleString("en-IN") : "-",
// // //       item.balance.toLocaleString("en-IN"),
// // //     ]);

// // //     autoTable(doc, {
// // //       head: [tableColumn],
// // //       body: tableRows,
// // //       startY: 70,
// // //       styles: {
// // //         fontSize: 9,
// // //         cellPadding: 3,
// // //         overflow: "linebreak",
// // //         lineColor: [220, 220, 220],
// // //         lineWidth: 0.1,
// // //       },
// // //       headStyles: {
// // //         fillColor: [0, 51, 102],
// // //         textColor: [255, 255, 255],
// // //         fontSize: 10,
// // //         halign: "center",
// // //       },
// // //       columnStyles: {
// // //         0: { halign: "center", cellWidth: 22 },
// // //         1: { halign: "center", cellWidth: 22 },
// // //         2: { halign: "left", cellWidth: 90 }, // ✅ wider remarks column
// // //         3: { halign: "center", cellWidth: 30 },
// // //         4: { halign: "center", cellWidth: 30 },
// // //         5: { halign: "right", cellWidth: 30 },
// // //         6: { halign: "right", cellWidth: 30 },
// // //         7: { halign: "right", cellWidth: 30 },
// // //       },
// // //       alternateRowStyles: { fillColor: [245, 248, 255] },
// // //       margin: { left: 10, right: 10 },
// // //       tableWidth: "auto",
// // //       didDrawPage: (data) => {
// // //         doc.setFontSize(9);
// // //         doc.text("This is a system-generated statement.", 14, doc.internal.pageSize.height - 10);
// // //       },
// // //     });

// // //     doc.save("AccountStatement.pdf");
// // //   };

// // //   // Pagination logic
// // //   const maxVisiblePages = 5;
// // //   const startPage = Math.floor((currentPage - 1) / maxVisiblePages) * maxVisiblePages + 1;
// // //   const endPage = Math.min(startPage + maxVisiblePages - 1, totalPages);
// // //   const pageNumbers = [];
// // //   for (let i = startPage; i <= endPage; i++) pageNumbers.push(i);

// // //   return (
// // //     <div className="transaction-container">
// // //       <div className="statement-top">
// // //         <h1>STATE BANK OF INDIA</h1>
// // //         <h2>Statement of Account</h2>
// // //         <p><strong>Customer:</strong> {statementData.customer.name}</p>
// // //         <p><strong>Account No:</strong> {statementData.account.number}</p>
// // //         <p><strong>Branch:</strong> {statementData.account.branch}</p>
// // //         <p><strong>IFSC:</strong> {statementData.account.ifsc}</p>
// // //         {/* <p><strong>Statement Date:</strong> {statementData.statementDate}</p>
// // //         <p><strong>Period:</strong> {statementData.period}</p> */}
// // //         <button className="download-btn" onClick={downloadPDF}>
// // //           Download PDF
// // //         </button>
// // //       </div>

// // //       <div className="balance-summary">
// // //         <div className="balance-card">
// // //           <h4>Clear Balance</h4>
// // //           <p>₹{statementData.balanceSummary.clearBalance}</p>
// // //         </div>
// // //         <div className="balance-card">
// // //           <h4>Uncleared Amount</h4>
// // //           <p>₹{statementData.balanceSummary.unclearedAmount}</p>
// // //         </div>
// // //         <div className="balance-card">
// // //           <h4>Interest Rate</h4>
// // //           <p>{statementData.account.interestRate}% p.a.</p>
// // //         </div>
// // //         <div className="balance-card">
// // //           <h4>Account Open Date</h4>
// // //           <p>{statementData.account.openDate}</p>
// // //         </div>
// // //       </div>

// // //       <div className="table-wrapper">
// // //         <table className="transaction-table">
// // //           <thead>
// // //             <tr>
// // //               <th>Date</th>
// // //               <th>Value Date</th>
// // //               <th>Remarks</th>
// // //               <th>Ref No.</th>
// // //               <th>Branch</th>
// // //               <th>Debit (₹)</th>
// // //               <th>Credit (₹)</th>
// // //               <th>Balance (₹)</th>
// // //             </tr>
// // //           </thead>
// // //           <tbody>
// // //             {currentRows.map((item, index) => (
// // //               <tr key={index}>
// // //                 <td>{item.date}</td>
// // //                 <td>{item.valueDate}</td>
// // //                 <td className="remarks">{item.remarks}</td>
// // //                 <td>{item.refNo}</td>
// // //                 <td>{item.branch}</td>
// // //                 <td className="debit">
// // //                   {item.debit > 0 ? `₹${item.debit.toLocaleString("en-IN")}` : "-"}
// // //                 </td>
// // //                 <td className="credit">
// // //                   {item.credit > 0 ? `₹${item.credit.toLocaleString("en-IN")}` : "-"}
// // //                 </td>
// // //                 <td className="balance">₹{item.balance.toLocaleString("en-IN")}</td>
// // //               </tr>
// // //             ))}
// // //           </tbody>
// // //         </table>

// // //         <div className="pagination">
// // //           <button
// // //             disabled={currentPage === 1}
// // //             onClick={() => handlePageChange(currentPage - 1)}
// // //             className="nav-btn"
// // //           >
// // //             Previous
// // //           </button>

// // //           {pageNumbers.map((num) => (
// // //             <button
// // //               key={num}
// // //               className={`page-btn ${currentPage === num ? "active" : ""}`}
// // //               onClick={() => handlePageChange(num)}
// // //             >
// // //               {num}
// // //             </button>
// // //           ))}

// // //           <button
// // //             disabled={currentPage === totalPages}
// // //             onClick={() => handlePageChange(currentPage + 1)}
// // //             className="nav-btn"
// // //           >
// // //             Next
// // //           </button>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Transaction;


// // import React, { useState } from "react";
// // import "./Transaction.css";
// // import statementData from "../../data/transactions";
// // import jsPDF from "jspdf";
// // import autoTable from "jspdf-autotable";

// // const Transaction = () => {
// //   const [currentPage, setCurrentPage] = useState(1);
// //   const rowsPerPage = 10;
// //   const totalPages = Math.ceil(statementData.transactions.length / rowsPerPage);

// //   const indexOfLastRow = currentPage * rowsPerPage;
// //   const indexOfFirstRow = indexOfLastRow - rowsPerPage;
// //   const currentRows = statementData.transactions.slice(
// //     indexOfFirstRow,
// //     indexOfLastRow
// //   );

// //   const handlePageChange = (page) => setCurrentPage(page);

// //   // ✅ PDF generation
// //   const downloadPDF = () => {
// //     const doc = new jsPDF("l", "mm", "a4");

// //     // Header
// //     doc.setFontSize(16);
// //     doc.setTextColor(0, 51, 102);
// //     doc.text("STATE BANK OF INDIA", 14, 15);
// //     doc.setFontSize(13);
// //     doc.text("Statement of Account", 14, 22);

// //     // Account Info
// //     doc.setFontSize(10);
// //     doc.setTextColor(0, 0, 0);
// //     doc.text(`Customer: ${statementData.customer.name}`, 14, 32);
// //     doc.text(`Account No: ${statementData.account.number}`, 14, 38);
// //     doc.text(`Branch: ${statementData.account.branch}`, 14, 44);
// //     doc.text(`IFSC: ${statementData.account.ifsc}`, 14, 50);
// //     doc.text(`Statement Date: ${statementData.statementDate}`, 14, 56);
// //     doc.text(`Period: ${statementData.period}`, 14, 62);

// //     // Table Columns
// //     const tableColumn = [
// //       "Date",
// //       "Value Date",
// //       "Remarks",
// //       "Ref No.",
// //       "Branch",
// //       "Debit (₹)",
// //       "Credit (₹)",
// //       "Balance (₹)",
// //     ];

// //     const tableRows = statementData.transactions.map((item) => [
// //       item.date,
// //       item.valueDate,
// //       item.remarks,
// //       item.refNo,
// //       item.branch,
// //       item.debit > 0 ? item.debit.toLocaleString("en-IN") : "-",
// //       item.credit > 0 ? item.credit.toLocaleString("en-IN") : "-",
// //       item.balance.toLocaleString("en-IN"),
// //     ]);

// //     autoTable(doc, {
// //       head: [tableColumn],
// //       body: tableRows,
// //       startY: 70,
// //       styles: { fontSize: 9, cellPadding: 3 },
// //       headStyles: { fillColor: [0, 51, 102], textColor: [255, 255, 255] },
// //       columnStyles: { 2: { cellWidth: 90 } },
// //       alternateRowStyles: { fillColor: [245, 248, 255] },
// //     });

// //     doc.save("AccountStatement.pdf");
// //   };

// //   // Pagination logic
// //   const maxVisiblePages = 5;
// //   const startPage =
// //     Math.floor((currentPage - 1) / maxVisiblePages) * maxVisiblePages + 1;
// //   const endPage = Math.min(startPage + maxVisiblePages - 1, totalPages);
// //   const pageNumbers = [];
// //   for (let i = startPage; i <= endPage; i++) pageNumbers.push(i);

// //   return (
// //     <div className="transaction-container">
// //       {/* Statement Header */}
// //       <div className="statement-top">
// //         <h1>STATE BANK OF INDIA</h1>
// //         <h2>Statement of Account</h2>
// //         <p>
// //           <strong>Customer:</strong> {statementData.customer.name}
// //         </p>
// //         <p>
// //           <strong>Account No:</strong> {statementData.account.number}
// //         </p>
// //         <p>
// //           <strong>Branch:</strong> {statementData.account.branch}
// //         </p>
// //         <p>
// //           <strong>IFSC:</strong> {statementData.account.ifsc}
// //         </p>
// //         <p>
// //           <strong>Statement Date:</strong> {statementData.statementDate}
// //         </p>
// //         <p>
// //           <strong>Period:</strong> {statementData.period}
// //         </p>
// //         <button className="download-btn" onClick={downloadPDF}>
// //           Download PDF
// //         </button>
// //       </div>

// //       {/* Balance Summary */}
// //       <div className="balance-summary">
// //         <div className="balance-card">
// //           <h4>Clear Balance</h4>
// //           <p>₹{statementData.balanceSummary.clearBalance}</p>
// //         </div>
// //         <div className="balance-card">
// //           <h4>Uncleared Amount</h4>
// //           <p>₹{statementData.balanceSummary.unclearedAmount}</p>
// //         </div>
// //         <div className="balance-card">
// //           <h4>Interest Rate</h4>
// //           <p>{statementData.account.interestRate}% p.a.</p>
// //         </div>
// //         <div className="balance-card">
// //           <h4>Account Open Date</h4>
// //           <p>{statementData.account.openDate}</p>
// //         </div>
// //       </div>

// //       {/* Transactions Table */}
// //       <div className="table-wrapper">
// //         <table className="transaction-table">
// //           <thead>
// //             <tr>
// //               <th>Date</th>
// //               <th>Value Date</th>
// //               <th>Remarks</th>
// //               <th>Ref No.</th>
// //               <th>Branch</th>
// //               <th>Debit (₹)</th>
// //               <th>Credit (₹)</th>
// //               <th>Balance (₹)</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {currentRows.map((item, index) => (
// //               <tr key={index}>
// //                 <td>{item.date}</td>
// //                 <td>{item.valueDate}</td>
// //                 <td className="remarks">{item.remarks}</td>
// //                 <td>{item.refNo}</td>
// //                 <td>{item.branch}</td>
// //                 <td className="debit">
// //                   {item.debit > 0
// //                     ? `₹${item.debit.toLocaleString("en-IN")}`
// //                     : "-"}
// //                 </td>
// //                 <td className="credit">
// //                   {item.credit > 0
// //                     ? `₹${item.credit.toLocaleString("en-IN")}`
// //                     : "-"}
// //                 </td>
// //                 <td className="balance">
// //                   ₹{item.balance.toLocaleString("en-IN")}
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>

// //         {/* Pagination */}
// //         <div className="pagination">
// //           <button
// //             disabled={currentPage === 1}
// //             onClick={() => handlePageChange(currentPage - 1)}
// //             className="nav-btn"
// //           >
// //             Previous
// //           </button>

// //           {pageNumbers.map((num) => (
// //             <button
// //               key={num}
// //               className={`page-btn ${currentPage === num ? "active" : ""}`}
// //               onClick={() => handlePageChange(num)}
// //             >
// //               {num}
// //             </button>
// //           ))}

// //           <button
// //             disabled={currentPage === totalPages}
// //             onClick={() => handlePageChange(currentPage + 1)}
// //             className="nav-btn"
// //           >
// //             Next
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Transaction;

// import React, { useState } from "react";
// import "./Transaction.css";
// import statementData from "../../data/transactions";
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";

// const Transaction = () => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const rowsPerPage = 10;
//   const totalPages = Math.ceil(statementData.transactions.length / rowsPerPage);

//   const indexOfLastRow = currentPage * rowsPerPage;
//   const indexOfFirstRow = indexOfLastRow - rowsPerPage;
//   const currentRows = statementData.transactions.slice(
//     indexOfFirstRow,
//     indexOfLastRow
//   );

//   const handlePageChange = (page) => setCurrentPage(page);

//   // ✅ PDF generation
//   const downloadPDF = () => {
//     const doc = new jsPDF("l", "mm", "a4");

//     // Header
//     doc.setFontSize(16);
//     doc.setTextColor(0, 51, 102);
//     doc.text("STATE BANK OF INDIA", 14, 15);
//     doc.setFontSize(13);
//     doc.text("Statement of Account", 14, 22);

//     // Account Info
//     doc.setFontSize(10);
//     doc.setTextColor(0, 0, 0);
//     doc.text(`Customer: ${statementData.customer.name}`, 14, 32);
//     doc.text(`Account No: ${statementData.account.number}`, 14, 38);
//     doc.text(`Branch: ${statementData.account.branch}`, 14, 44);
//     doc.text(`IFSC: ${statementData.account.ifsc}`, 14, 50);
//     doc.text(`Statement Date: ${statementData.statementDate}`, 14, 56);
//     doc.text(`Period: ${statementData.period}`, 14, 62);

//     // Table Columns
//     const tableColumn = [
//       "Date",
//       "Value Date",
//       "Remarks",
//       "Ref No.",
//       "Branch",
//       "Debit (₹)",
//       "Credit (₹)",
//       "Balance (₹)",
//     ];

//     const tableRows = statementData.transactions.map((item) => [
//       item.date,
//       item.valueDate,
//       item.remarks,
//       item.refNo,
//       item.branch,
//       item.debit > 0 ? item.debit.toLocaleString("en-IN") : "-",
//       item.credit > 0 ? item.credit.toLocaleString("en-IN") : "-",
//       item.balance.toLocaleString("en-IN"),
//     ]);

//     autoTable(doc, {
//       head: [tableColumn],
//       body: tableRows,
//       startY: 70,
//       styles: { fontSize: 9, cellPadding: 3 },
//       headStyles: { fillColor: [0, 51, 102], textColor: [255, 255, 255] },
//       columnStyles: { 2: { cellWidth: 90 } },
//       alternateRowStyles: { fillColor: [245, 248, 255] },
//     });

//     doc.save("AccountStatement.pdf");
//   };

//   // Pagination logic
//   const maxVisiblePages = 5;
//   const startPage =
//     Math.floor((currentPage - 1) / maxVisiblePages) * maxVisiblePages + 1;
//   const endPage = Math.min(startPage + maxVisiblePages - 1, totalPages);
//   const pageNumbers = [];
//   for (let i = startPage; i <= endPage; i++) pageNumbers.push(i);

//   return (
//     <div className="transaction-container">
//       {/* Statement Header */}
//       <div className="statement-top">
//         <h1>STATE BANK OF INDIA</h1>
//         <h2>Statement of Account</h2>
//         <p>
//           <strong>Customer:</strong> {statementData.customer.name}
//         </p>
//         <p>
//           <strong>Account No:</strong> {statementData.account.number}
//         </p>
//         <p>
//           <strong>Branch:</strong> {statementData.account.branch}
//         </p>
//         <p>
//           <strong>IFSC:</strong> {statementData.account.ifsc}
//         </p>
//         <p>
//           <strong>Statement Date:</strong> {statementData.statementDate}
//         </p>
//         <p>
//           <strong>Period:</strong> {statementData.period}
//         </p>
//         <button className="download-btn" onClick={downloadPDF}>
//           Download PDF
//         </button>
//       </div>

//       {/* Balance Summary */}
//       <div className="balance-summary">
//         <div className="balance-card">
//           <h4>Clear Balance</h4>
//           <p>₹{statementData.balanceSummary.clearBalance}</p>
//         </div>
//         <div className="balance-card">
//           <h4>Uncleared Amount</h4>
//           <p>₹{statementData.balanceSummary.unclearedAmount}</p>
//         </div>
//         <div className="balance-card">
//           <h4>Interest Rate</h4>
//           <p>{statementData.account.interestRate}% p.a.</p>
//         </div>
//         <div className="balance-card">
//           <h4>Account Open Date</h4>
//           <p>{statementData.account.openDate}</p>
//         </div>
//       </div>

//       {/* Transactions Table */}
//       <div className="table-wrapper">
//         <table className="transaction-table">
//           <thead>
//             <tr>
//               <th>Date</th>
//               <th>Value Date</th>
//               <th>Remarks</th>
//               {/* <th>Ref No.</th> */}
//               {/* <th>Branch</th> */}
//               <th>Debit (₹)</th>
//               <th>Credit (₹)</th>
//               <th>Balance (₹)</th>
//             </tr>
//           </thead>
//           <tbody>
//             {currentRows.map((item, index) => (
//               <tr key={index}>
//                 <td>{item.date}</td>
//                 <td>{item.valueDate}</td>
//                 <td className="remarks">{item.remarks}</td>
//                 <td>{item.refNo}</td>
//                 <td>{item.branch}</td>
//                 <td className="debit">
//                   {item.debit > 0
//                     ? `₹${item.debit.toLocaleString("en-IN")}`
//                     : "-"}
//                 </td>
//                 <td className="credit">
//                   {item.credit > 0
//                     ? `₹${item.credit.toLocaleString("en-IN")}`
//                     : "-"}
//                 </td>
//                 <td className="balance">
//                   ₹{item.balance.toLocaleString("en-IN")}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {/* Pagination */}
//         <div className="pagination">
//           <button
//             disabled={currentPage === 1}
//             onClick={() => handlePageChange(currentPage - 1)}
//             className="nav-btn"
//           >
//             Previous
//           </button>

//           {pageNumbers.map((num) => (
//             <button
//               key={num}
//               className={`page-btn ${currentPage === num ? "active" : ""}`}
//               onClick={() => handlePageChange(num)}
//             >
//               {num}
//             </button>
//           ))}

//           <button
//             disabled={currentPage === totalPages}
//             onClick={() => handlePageChange(currentPage + 1)}
//             className="nav-btn"
//           >
//             Next
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Transaction;


import React, { useState } from "react";
import "./Transaction.css";
import statementData from "../../data/transactions";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const Transaction = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;
  const totalPages = Math.ceil(statementData.transactions.length / rowsPerPage);

  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = statementData.transactions.slice(
    indexOfFirstRow,
    indexOfLastRow
  );

  const handlePageChange = (page) => setCurrentPage(page);

  // ✅ PDF generation
  const downloadPDF = () => {
    const doc = new jsPDF("l", "mm", "a4");

    // Header
    doc.setFontSize(16);
    doc.setTextColor(0, 51, 102);
    doc.text("STATE BANK OF INDIA", 14, 15);
    doc.setFontSize(13);
    doc.text("Statement of Account", 14, 22);

    // Account Info
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.text(`Customer: ${statementData.customer.name}`, 14, 32);
    doc.text(`Account No: ${statementData.account.number}`, 14, 38);
    doc.text(`Branch: ${statementData.account.branch}`, 14, 44);
    doc.text(`IFSC: ${statementData.account.ifsc}`, 14, 50);
    doc.text(`Statement Date: ${statementData.statementDate}`, 14, 56);
    doc.text(`Period: ${statementData.period}`, 14, 62);

    // Table Columns
    const tableColumn = [
      "Date",
      "Value Date",
      "Remarks",
      "Debit (₹)",
      "Credit (₹)",
      "Balance (₹)",
    ];

    const tableRows = statementData.transactions.map((item) => [
      item.date,
      item.valueDate,
      item.remarks,
      item.debit > 0 ? item.debit.toLocaleString("en-IN") : "-",
      item.credit > 0 ? item.credit.toLocaleString("en-IN") : "-",
      item.balance.toLocaleString("en-IN"),
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 70,
      styles: { fontSize: 9, cellPadding: 3 },
      headStyles: { fillColor: [0, 51, 102], textColor: [255, 255, 255] },
      alternateRowStyles: { fillColor: [245, 248, 255] },
    });

    doc.save("AccountStatement.pdf");
  };

  // Pagination logic
  const maxVisiblePages = 5;
  const startPage =
    Math.floor((currentPage - 1) / maxVisiblePages) * maxVisiblePages + 1;
  const endPage = Math.min(startPage + maxVisiblePages - 1, totalPages);
  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) pageNumbers.push(i);

  return (
    <div className="transaction-container">
      {/* Statement Header */}
      <div className="statement-top">
        <h1>STATE BANK OF INDIA</h1>
        <h2>Statement of Account</h2>
        <p>
          <strong>Customer:</strong> {statementData.customer.name}
        </p>
        <p>
          <strong>Account No:</strong> {statementData.account.number}
        </p>
        <p>
          <strong>Branch:</strong> {statementData.account.branch}
        </p>
        <p>
          <strong>IFSC:</strong> {statementData.account.ifsc}
        </p>
        <p>
          <strong>Statement Date:</strong> {statementData.statementDate}
        </p>
        <p>
          <strong>Period:</strong> {statementData.period}
        </p>
        <button className="download-btn" onClick={downloadPDF}>
          Download PDF
        </button>
      </div>

      {/* Balance Summary */}
      <div className="balance-summary">
        <div className="balance-card">
          <h4>Clear Balance</h4>
          <p>₹{statementData.balanceSummary.clearBalance}</p>
        </div>
        <div className="balance-card">
          <h4>Uncleared Amount</h4>
          <p>₹{statementData.balanceSummary.unclearedAmount}</p>
        </div>
        <div className="balance-card">
          <h4>Interest Rate</h4>
          <p>{statementData.account.interestRate}% p.a.</p>
        </div>
        <div className="balance-card">
          <h4>Account Open Date</h4>
          <p>{statementData.account.openDate}</p>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="table-wrapper">
        <table className="transaction-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Value Date</th>
              <th>Remarks</th>
              <th>Debit (₹)</th>
              <th>Credit (₹)</th>
              <th>Balance (₹)</th>
            </tr>
          </thead>
          <tbody>
            {currentRows.map((item, index) => (
              <tr key={index}>
                <td>{item.date}</td>
                <td>{item.valueDate}</td>
                <td className="remarks">{item.remarks}</td>
                <td className="debit">
                  {item.debit > 0
                    ? `₹${item.debit.toLocaleString("en-IN")}`
                    : "-"}
                </td>
                <td className="credit">
                  {item.credit > 0
                    ? `₹${item.credit.toLocaleString("en-IN")}`
                    : "-"}
                </td>
                <td className="balance">
                  ₹{item.balance.toLocaleString("en-IN")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="pagination">
          <button
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
            className="nav-btn"
          >
            Previous
          </button>

          {pageNumbers.map((num) => (
            <button
              key={num}
              className={`page-btn ${currentPage === num ? "active" : ""}`}
              onClick={() => handlePageChange(num)}
            >
              {num}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
            className="nav-btn"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Transaction;
