import React from "react";
import "./MegaMenu.css";

import {
  FaShieldAlt,
  FaUserShield,
  FaFileInvoice,
  FaMoneyCheckAlt,
  FaPiggyBank,
  FaExclamationTriangle,
  FaUmbrella,
  FaHeartbeat,
  FaCar,
  FaPlane,
  FaUsers,
  FaCalculator,
  FaFileAlt,
  FaUserCircle,
} from "react-icons/fa";

const MegaMenu = ({ type, closeMenu }) => {

  const servicesData = {
    quickServices: [
      {
        icon: <FaUserShield />,
        title: "Account Related",
      },
      {
        icon: <FaPiggyBank />,
        title: "Pension Related",
      },
      {
        icon: <FaFileInvoice />,
        title: "Tax Related",
      },
      {
        icon: <FaMoneyCheckAlt />,
        title: "Cheque Services",
      },
      {
        icon: <FaShieldAlt />,
        title: "Doorstep Banking",
      },
      {
        icon: <FaMoneyCheckAlt />,
        title: "Positive Pay System",
      },
    ],

    quickLinks: [
      {
        icon: <FaFileAlt />,
        title: "Manage Nominee",
      },
      {
        icon: <FaUserCircle />,
        title: "Manage My Profile",
      },
      {
        icon: <FaShieldAlt />,
        title: "e-Secure Lock",
      },
      {
        icon: <FaMoneyCheckAlt />,
        title: "Stop Cheque",
      },
      {
        icon: <FaShieldAlt />,
        title: "Update My Security",
      },
      {
        icon: <FaExclamationTriangle />,
        title: "Report Unauthorized Transactions",
      },
    ],
  };

  const insuranceData = {
    lifeInsurance: [
      {
        icon: <FaUmbrella />,
        title: "Protection Plans",
      },
      {
        icon: <FaHeartbeat />,
        title: "Child Plans",
      },
      {
        icon: <FaUserShield />,
        title: "Retirement Plans",
      },
      {
        icon: <FaPiggyBank />,
        title: "Wealth Creation",
      },
      {
        icon: <FaMoneyCheckAlt />,
        title: "Savings Plans",
      },
      {
        icon: <FaUsers />,
        title: "Group Plans",
      },
    ],

    generalInsurance: [
      {
        icon: <FaHeartbeat />,
        title: "Health Plans",
      },
      {
        icon: <FaCar />,
        title: "Motor Insurance",
      },
      {
        icon: <FaPlane />,
        title: "Travel Insurance",
      },
      {
        icon: <FaUserShield />,
        title: "Accident Insurance",
      },
      {
        icon: <FaUsers />,
        title: "Group Plans",
      },
    ],

    quickLinks: [
      {
        icon: <FaFileAlt />,
        title: "Manage Policies",
      },
      {
        icon: <FaFileInvoice />,
        title: "Resume Application",
      },
      {
        icon: <FaCalculator />,
        title: "Tools & Calculators",
      },
    ],
  };

  return (
    <div className="mega-menu-overlay">

      <div className="mega-menu">

        {/* SERVICES MENU */}

        {type === "services" && (
          <>

            <div className="mega-column">

              <h3>Quick Services</h3>

              {servicesData.quickServices.map(
                (item, index) => (
                  <div
                    className="mega-item"
                    key={index}
                  >
                    <span className="icon">
                      {item.icon}
                    </span>

                    <p>{item.title}</p>
                  </div>
                )
              )}

            </div>

            <div className="mega-column">

              <h3>Quick Links</h3>

              {servicesData.quickLinks.map(
                (item, index) => (
                  <div
                    className="mega-item"
                    key={index}
                  >
                    <span className="icon">
                      {item.icon}
                    </span>

                    <p>{item.title}</p>
                  </div>
                )
              )}

            </div>

          </>
        )}

        {/* INSURANCE MENU */}

        {type === "insurance" && (
          <>

            <div className="mega-column">

              <h3>Life Insurance</h3>

              {insuranceData.lifeInsurance.map(
                (item, index) => (
                  <div
                    className="mega-item"
                    key={index}
                  >
                    <span className="icon">
                      {item.icon}
                    </span>

                    <p>{item.title}</p>
                  </div>
                )
              )}

            </div>

            <div className="mega-column">

              <h3>General Insurance</h3>

              {insuranceData.generalInsurance.map(
                (item, index) => (
                  <div
                    className="mega-item"
                    key={index}
                  >
                    <span className="icon">
                      {item.icon}
                    </span>

                    <p>{item.title}</p>
                  </div>
                )
              )}

            </div>

            <div className="mega-column">

              <h3>Quick Links</h3>

              {insuranceData.quickLinks.map(
                (item, index) => (
                  <div
                    className="mega-item"
                    key={index}
                  >
                    <span className="icon">
                      {item.icon}
                    </span>

                    <p>{item.title}</p>
                  </div>
                )
              )}

            </div>

          </>
        )}

      </div>

    </div>
  );
};

export default MegaMenu;