import React, { useState } from "react";
import {
  FaSearch,
  FaBell,
  FaCog,
  FaBars,
  FaTimes,
  FaChevronDown,
} from "react-icons/fa";

import "./Header.css";
import MegaMenu from "../MegaMenu/MegaMenu";

const Header = ({ activeTab, setActiveTab }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [menuType, setMenuType] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`Searching for: ${searchQuery}`);
  };

  const menuItems = [
    "overview",
    "accounts",
    "payments",
    "deposits",
    "loans",
    "cards",
    "investments",
    "insurance",
    "services",
  ];

  return (
    <div className="header-wrapper">
      {/* TOP BAR */}
      <div className="top-strip">
        <p>
          Welcome back 👋 Secure Banking Experience
        </p>

        <div className="top-right">
          <span>Last Login: Today 10:45 AM</span>
          <span className="online-status">
            ● Online
          </span>
        </div>
      </div>

      {/* MAIN HEADER */}
      <div className="header">
        {/* LEFT */}
        <div className="header-left">
          {/* MOBILE MENU */}
          <button
            className="mobile-toggle"
            onClick={() =>
              setMobileMenu(!mobileMenu)
            }
          >
            {mobileMenu ? <FaTimes /> : <FaBars />}
          </button>

          {/* LOGO */}
          <div className="logo-section">
            <div className="logo-circle">
              SBI
            </div>

            <div className="logo-text">
              <h2>
                yono <span>SBI</span>
              </h2>

              <p>Personal Internet Banking</p>
            </div>
          </div>
        </div>

        {/* CENTER MENU */}
        <div
          className={`menu ${
            mobileMenu ? "show-menu" : ""
          }`}
        >
          {menuItems.map((item) => (
            <span
              key={item}
              className={
                activeTab === item
                  ? "active-link"
                  : ""
              }
              onClick={() => {
                setActiveTab(item);
                setMobileMenu(false);
              }}
              onMouseEnter={() => {
                if (
                  item === "insurance" ||
                  item === "services"
                ) {
                  setMenuType(item);
                } else {
                  setMenuType("");
                }
              }}
            >
              {item.charAt(0).toUpperCase() +
                item.slice(1)}

              {(item === "insurance" ||
                item === "services") && (
                <FaChevronDown className="dropdown-icon" />
              )}
            </span>
          ))}
        </div>

        {/* RIGHT */}
        <div className="header-right">
          {/* SEARCH */}
          <form
            className="search-bar"
            onSubmit={handleSearch}
          >
            <FaSearch className="search-icon" />

            <input
              type="text"
              placeholder="Search services, payments..."
              value={searchQuery}
              onChange={(e) =>
                setSearchQuery(e.target.value)
              }
            />
          </form>

          {/* ICONS */}
          <div className="header-icons">
            <div className="icon-box">
              <FaBell />
              <span className="notification-badge">
                3
              </span>
            </div>

            <div className="icon-box">
              <FaCog />
            </div>
          </div>

          {/* PROFILE */}
          <div className="profile-card">
            <div className="profile-circle">
              DD
            </div>

            <div className="profile-info">
              <h4>Debabrata Das</h4>
              <p>Premium User</p>
            </div>
          </div>
        </div>
      </div>

      {/* MEGA MENU */}
      {menuType && (
        <div
          className="mega-menu-container"
          onMouseLeave={() =>
            setMenuType("")
          }
        >
          <MegaMenu type={menuType} />
        </div>
      )}
    </div>
  );
};

export default Header;