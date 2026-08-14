import React from "react";
import "./statementpdf.css";
import sbiLogo from "../../assets/sbi-logo.png";

const StatementPDF = ({
    statementData,
    filteredTransactions,
    statementPeriod
}) => {
    return (
        <div id="statement-pdf" className="pdf-page">

            {/* Header */}

            <div className="pdf-header">

                <img
                    src={sbiLogo}
                    alt=""
                    className="logo"
                />

                <div className="header-text">
                    <p>
                        Receive your statements by email.
                    </p>

                    <p>
                        Please Register your email-id with your
                        branch now!
                    </p>
                </div>

                

            </div>

            <div className="top-row">

                <div>
                    <b>
                        Registered Branch Code :
                        {" "}
                        {statementData.account.branchCode}
                    </b>
                </div>

                {/* <div>
                    <b>
                        Thank you for choosing WhatsApp
                        Banking services of State Bank of
                        India
                    </b>
                </div> */}

            </div>

            <div className="address-row">

                <div>

                    <p>
                        {statementData.customer.name}
                    </p>

                    <p>
                        {statementData.customer.address}
                    </p>

                </div>

                <div className="important-box">

                    <b>Important</b>

                    <p>
                        Dear Customer, as part of our green
                        initiative, all statements of account
                        will be sent via e-mail.

                        We request you to update your e-mail
                        id at your home branch.
                    </p>

                </div>

            </div>

            <h3 className="statement-title">

                Statement of

                {" "}

                {statementData.account.accountName}

                {" "}

                (A/c-

                xxxxxxxxxxxxxx832

                )

                between

                {" "}

                {statementPeriod}

            </h3>

            <div className="account-info">

                <p>
                    Account Number :
                    {" "}
                    xxxxxxxxxxxxxx832
                </p>

                <p>
                    Branch :
                    {" "}
                    {statementData.account.branchCode}
                </p>

                <p>
                    Account Name :
                    {" "}
                    {statementData.account.accountName}
                </p>

                <p>
                    Interest Rate :
                    {" "}
                    {statementData.account.interestRate}
                </p>

                <p>
                    CIF NO :
                    {" "}
                    {statementData.customer.cifNumber}
                </p>

                <p>
                    Balance as on
                    {" "}
                    {statementData.statementDate}
                    {" : "}
                    {statementData.balanceSummary.closingBalance}
                </p>

            </div>

            <table className="txn-table">

                <thead>

                    <tr>

                        <th>Txn Date</th>

                        <th>Value Date</th>

                        <th>Description</th>

                        <th>Debit</th>

                        <th>Credit</th>

                        <th>Balance</th>

                    </tr>

                </thead>

                <tbody>

                    {filteredTransactions.map((txn, i) => (

                        <tr key={i}>

                            <td>{txn.date}</td>

                            <td>{txn.valueDate}</td>

                            <td>{txn.remarks}</td>

                            <td>
                                {txn.debit
                                    ? txn.debit.toFixed(2)
                                    : ""}
                            </td>

                            <td>
                                {txn.credit
                                    ? txn.credit.toFixed(2)
                                    : ""}
                            </td>

                            <td>
                                {txn.balance.toFixed(2)}
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
};

export default StatementPDF;