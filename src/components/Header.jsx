
import React from "react";
import { useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();

  const pageDetails = {
    "/dashboard": {
      title: "Dashboard",
      description: "Welcome back! Here's your tractor business overview."
    },
    "/tractors": {
      title: "Tractor Management",
      description: "Manage all your tractors in one place."
    }
  };

  const currentPage = pageDetails[location.pathname] || {
    title: "Tractor Hishob",
    description: "Manage your tractor business efficiently."
  };

  return (
    <header className="top-header">
      <div>
        <h2>{currentPage.title}</h2>
        <p>{currentPage.description}</p>
      </div>

      <div className="header-right">
        <button className="notification-btn">🔔</button>

        <div className="header-profile">
          <div className="profile-avatar">O</div>
          <span>Owner</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
