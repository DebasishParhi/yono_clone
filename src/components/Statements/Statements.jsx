import React, { useMemo, useState } from "react";
import "./Statements.css";
import statementData from "../../data/transactions";

import jsPDF from "jspdf";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import html2canvas from "html2canvas";
import StatementPDF from "./statementpdf";

const Statement = () => {
  const transactions = statementData.transactions || [];

  const financialYears = [
    "2026-27",
    "2025-26",
    "2024-25",
    "2023-24",
  ];

  const [filterType, setFilterType] = useState("duration");

  const [selectedRange, setSelectedRange] = useState("1M");

  const [financialYear, setFinancialYear] =
    useState("2025-26");

  const [format, setFormat] = useState("PDF");

  const [showStatement, setShowStatement] =
    useState(false);

  const [includeSummary, setIncludeSummary] =
    useState(false);

  const [includeNominee, setIncludeNominee] =
    useState(false);

  const [fromDate, setFromDate] = useState("");

  const [toDate, setToDate] = useState("");

  const filteredTransactions = useMemo(() => {

    if (!transactions.length) return [];

    const [day, month, year] =
      statementData.statementDate.split("-");

    const statementDate = new Date(
      year,
      month - 1,
      day
    );

    if (filterType === "duration") {

      if (selectedRange === "ALL")
        return transactions;

      // Custom Date Range
      if (selectedRange === "CUSTOM") {

        if (!fromDate || !toDate)
          return [];

        const from = new Date(fromDate);

        const to = new Date(toDate);

        to.setHours(23, 59, 59);

        return transactions.filter((txn) => {

          const [d, m, y] =
            txn.date.split("/");

          const txnDate = new Date(
            y,
            m - 1,
            d
          );

          return (
            txnDate >= from &&
            txnDate <= to
          );
        });
      }

      let months = 1;

      switch (selectedRange) {

        case "1M":
          months = 1;
          break;

        case "3M":
          months = 3;
          break;

        case "6M":
          months = 6;
          break;

        case "12M":
          months = 12;
          break;

        default:
          months = 1;
      }

      const start = new Date(statementDate);

      start.setMonth(
        start.getMonth() - months
      );

      return transactions.filter((txn) => {

        const [d, m, y] =
          txn.date.split("/");

        const txnDate = new Date(
          y,
          m - 1,
          d
        );

        return (
          txnDate >= start &&
          txnDate <= statementDate
        );
      });
    }

    const [startYear] =
      financialYear.split("-");

    const fyStart = new Date(
      Number(startYear),
      3,
      1
    );

    const fyEnd = new Date(
      Number(startYear) + 1,
      2,
      31,
      23,
      59,
      59
    );

    return transactions.filter((txn) => {

      const [d, m, y] =
        txn.date.split("/");

      const txnDate = new Date(
        y,
        m - 1,
        d
      );

      return (
        txnDate >= fyStart &&
        txnDate <= fyEnd
      );
    });

  }, [

    transactions,
    filterType,
    selectedRange,
    financialYear,
    fromDate,
    toDate

  ]);

  const downloadPDF = async () => {
  const input = document.getElementById("statement-pdf");

  if (!input) {
    alert("Statement not found");
    return;
  }

  const canvas = await html2canvas(input, {
    scale: 1,
    useCORS: true,
    backgroundColor: "#ffffff",
    scrollX: 0,
    scrollY: -window.scrollY,
  });


console.log("Canvas Width:", canvas.width);
console.log("Canvas Height:", canvas.height);


const pdf = new jsPDF("p", "mm", "a4");
const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();
  const imgData = canvas.toDataURL("image/jpeg", 0.95);

pdf.addImage(
  imgData,
  "JPEG",
  0,
  0,
  pdfWidth,
  pdfHeight
);

console.log("substring",imgData.substring(0, 50));



  

  const imgWidth = pdfWidth;

  const imgHeight =
    (canvas.height * imgWidth) / canvas.width;

  let heightLeft = imgHeight;

  let position = 0;

  pdf.addImage(
    imgData,
    "PNG",
    0,
    position,
    imgWidth,
    imgHeight,
    "",
    "FAST"
  );

  heightLeft -= pdfHeight;

  while (heightLeft > 0) {
    position = heightLeft - imgHeight;

    pdf.addPage();

    pdf.addImage(
      imgData,
      "PNG",
      0,
      position,
      imgWidth,
      imgHeight,
      "",
      "FAST"
    );

    heightLeft -= pdfHeight;
  }

  pdf.save("Account_Statement.pdf");
};

const getStatementPeriod = () => {

  // Statement Date (30-07-2026)
  const [d, m, y] = statementData.statementDate.split("-");
  const endDate = new Date(y, m - 1, d);

  // Custom Range
  if (filterType === "duration" && selectedRange === "CUSTOM") {

    if (!fromDate || !toDate) return "";

    return `${fromDate.toLocaleDateString("en-GB")} to ${toDate.toLocaleDateString("en-GB")}`;
  }

  // Financial Year
  if (filterType === "financial") {

    const [startYear] = financialYear.split("-");

    return `01/04/${startYear} to 31/03/${Number(startYear) + 1}`;
  }

  // All Transactions
  if (selectedRange === "ALL") {
    return statementData.period;
  }

  let startDate = new Date(endDate);

  switch (selectedRange) {

    case "1M":
      startDate.setMonth(startDate.getMonth() - 1);
      break;

    case "3M":
      startDate.setMonth(startDate.getMonth() - 3);
      break;

    case "6M":
      startDate.setMonth(startDate.getMonth() - 6);
      break;

    case "12M":
      startDate.setMonth(startDate.getMonth() - 12);
      break;

    default:
      break;
  }

  return `${startDate.toLocaleDateString("en-GB")} to ${endDate.toLocaleDateString("en-GB")}`;
};

  const downloadExcel = () => {

    const worksheet =
      XLSX.utils.json_to_sheet(
        filteredTransactions
      );

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Statement"
    );

    const buffer =
      XLSX.write(workbook, {

        bookType: "xlsx",

        type: "array"

      });

    saveAs(
      new Blob([buffer]),

      "Statement.xlsx"
    );

  };

  const handleDownload = () => {

    if (!filteredTransactions.length) {

      alert("No Transactions Found");

      return;

    }

    setShowStatement(true);

    if (format === "PDF")

      downloadPDF();

    else

      downloadExcel();

  };

  return (
    <div className="statement-container">

      <h2 className="statement-heading">
        Request Statement
      </h2>

      <div className="statement-grid">

        {/* LEFT COLUMN */}

        <div className="statement-column">

          <label className="radio-row">

            <input
              type="radio"
              checked={filterType === "duration"}
              onChange={() => setFilterType("duration")}
            />

            <span>Select Duration</span>

          </label>

          <div className="field">

            <label>Duration</label>

            <select
              value={selectedRange}
              disabled={filterType !== "duration"}
              onChange={(e) =>
                setSelectedRange(e.target.value)
              }
            >
              <option value="1M">Last 1 Month</option>

              <option value="3M">Last 3 Months</option>

              <option value="6M">Last 6 Months</option>

              <option value="12M">Last 12 Months</option>

              <option value="CUSTOM">
                Custom Date Range
              </option>

              <option value="ALL">
                All Transactions
              </option>

            </select>

          </div>

          {selectedRange === "CUSTOM" && (
            <div className="custom-range">

              <div className="field">
                <DatePicker
                  selected={fromDate}
                  onChange={(date) => setFromDate(date)}
                  placeholderText="From"
                  dateFormat="dd/MM/yyyy"
                  className="date-picker"
                  popperPlacement="bottom-start"
                  popperClassName="statement-datepicker"
                />
              </div>

              <div className="field">
                <DatePicker
                  selected={toDate}
                  onChange={(date) => setToDate(date)}
                  placeholderText="To"
                  dateFormat="dd/MM/yyyy"
                  className="date-picker"
                  popperPlacement="bottom-start"
                  popperClassName="statement-datepicker"
                />
              </div>

            </div>
          )}

          <div className="field">

            <label>Format</label>

            <select
              value={format}
              onChange={(e) =>
                setFormat(e.target.value)
              }
            >
              <option value="PDF">
                PDF
              </option>

              <option value="Excel">
                Excel
              </option>

            </select>

          </div>

        </div>

        {/* RIGHT COLUMN */}

        <div className="statement-column">

          <label className="radio-row">

            <input
              type="radio"
              checked={filterType === "financial"}
              onChange={() =>
                setFilterType("financial")
              }
            />

            <span>Select Financial Year</span>

          </label>

          <div className="field">

            <label>Financial Year</label>

            <select
              value={financialYear}
              disabled={filterType !== "financial"}
              onChange={(e) =>
                setFinancialYear(e.target.value)
              }
            >

              {financialYears.map((year) => (

                <option
                  key={year}
                  value={year}
                >
                  {year}
                </option>

              ))}

            </select>

          </div>

        </div>

      </div>

      <div className="check-section">

        <label>

          <input
            type="checkbox"
            checked={includeSummary}
            onChange={() =>
              setIncludeSummary(!includeSummary)
            }
          />

          Include all account summary

        </label>

        <label>

          <input
            type="checkbox"
            checked={includeNominee}
            onChange={() =>
              setIncludeNominee(!includeNominee)
            }
          />

          Include nominee details

        </label>

      </div>

      <div className="password-text">

        Password Logic

      </div>

      <div className="note-box">

        Maximum 5 downloads per account in a day.
        <br />
        Maximum 2000 transactions per download.

      </div>

      <div className="button-row">

        <button className="outline-btn">
          Upload to Digilocker
        </button>

        <button className="outline-btn">
          Email
        </button>

        <button
          className="primary-btn"
          onClick={handleDownload}
        >
          Download
        </button>

      </div>

      <div
  style={{
    position: "absolute",
    left: "-9999px",
    top: "0",
    width: "210mm",
    background: "#fff",
    zIndex: -1,
  }}
>
  <StatementPDF
    statementData={statementData}
    filteredTransactions={filteredTransactions}
    statementPeriod={getStatementPeriod()}
  />
</div>

      {/* {showStatement && (

        <div className="statement-table-wrapper">

          <table className="statement-table">

            <thead>

              <tr>

                <th>Date</th>

                <th>Value Date</th>

                <th>Description</th>

                <th>Debit</th>

                <th>Credit</th>

                <th>Balance</th>

              </tr>

            </thead>

            <tbody>
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((txn, index) => (
                  <tr key={index}>
                    <td>{txn.date}</td>

                    <td>{txn.valueDate}</td>

                    <td className="remarks">
                      {txn.remarks}
                    </td>

                    <td className="debit">
                      {txn.debit > 0
                        ? `₹${txn.debit.toLocaleString("en-IN", {
                          minimumFractionDigits: 2,
                        })}`
                        : "-"}
                    </td>

                    <td className="credit">
                      {txn.credit > 0
                        ? `₹${txn.credit.toLocaleString("en-IN", {
                          minimumFractionDigits: 2,
                        })}`
                        : "-"}
                    </td>

                    <td className="balance">
                      ₹
                      {txn.balance.toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                      })}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="no-data"
                  >
                    No Transactions Found
                  </td>
                </tr>
              )}

            </tbody>

          </table>

          {includeSummary && (

            <div className="summary-card">

              <h3>Account Summary</h3>

              <div className="summary-grid">

                <div className="summary-item">
                  <span>Account Holder</span>
                  <strong>{statementData.account.accountName}</strong>
                </div>

                <div className="summary-item">
                  <span>Account Number</span>
                  <strong>{statementData.account.number}</strong>
                </div>

                <div className="summary-item">
                  <span>Account Type</span>
                  <strong>{statementData.account.accountType}</strong>
                </div>

                <div className="summary-item">
                  <span>Branch</span>
                  <strong>{statementData.account.branch}</strong>
                </div>

                <div className="summary-item">
                  <span>Branch Code</span>
                  <strong>{statementData.account.branchCode}</strong>
                </div>

                <div className="summary-item">
                  <span>IFSC</span>
                  <strong>{statementData.account.ifsc}</strong>
                </div>

                <div className="summary-item">
                  <span>Interest Rate</span>
                  <strong>{statementData.account.interestRate}</strong>
                </div>

                <div className="summary-item">
                  <span>Closing Balance</span>
                  <strong>{statementData.balanceSummary.closingBalance}</strong>
                </div>

              </div>

            </div>

          )}

          {includeNominee && (

            <div className="summary-card">

              <h3>Nominee Details</h3>

              {statementData.nominee ? (

                <div className="summary-grid">

                  <div className="summary-item">
                    <span>Name</span>
                    <strong>{statementData.nominee.name}</strong>
                  </div>

                  <div className="summary-item">
                    <span>Relationship</span>
                    <strong>{statementData.nominee.relationship}</strong>
                  </div>

                  <div className="summary-item">
                    <span>Percentage</span>
                    <strong>{statementData.nominee.share}</strong>
                  </div>

                </div>

              ) : (

                <p>No nominee details available.</p>

              )}

            </div>

          )}

        </div>

      )} */}

    </div>
    
  );
};


export default Statement;