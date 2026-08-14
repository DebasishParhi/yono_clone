import React from "react";
import "./TopHeader.css";

const TopHeader = () => {
  return (
    <div className="top-header">
      {/* LEFT SECTION */}
      <div className="top-left">
        <nav className="top-nav">
          <a href="#" className="active">Banking</a>
          <a href="#">Lifestyle</a>
          <a href="#">Rewards</a>
        </nav>
      </div>

      {/* RIGHT SECTION */}
      <div className="top-right">
        <span className="contact">
          Contact Us: <strong>022-20744646 (8AM–8PM)</strong> | 
          <strong>1800-11-1101 (24x7)</strong> | 
          <span className="email">ynbsupport@sbi.co.in</span>
        </span>

        <div className="controls">
          <select className="language-select">
            <option>English</option>
            <option>Hindi</option>
          </select>
          <button className="font-btn">A−</button>
          <button className="font-btn">A+</button>
          <button className="logout-btn">Logout</button>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
