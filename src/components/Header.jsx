
import React from "react";
import { useLocation } from "react-router-dom";

const Header = ({ onMenuClick }) => {
  const location = useLocation();

  const pageDetails = {
    "/dashboard": {
      title: "Dashboard",
      description: "Welcome back! Here's your tractor business overview."
    },
    "/tractors": {
      title: "Tractor Management",
      description: "Manage all your tractors in one place."
    },
    "/customers": {
      title: "Customer Management",
      description: "Manage your customers and their details."
    },
    "/add-work": {
      title: "Add Work",
      description: "Record new tractor work and billing details."
    },
    "/payments": {
      title: "Payment Management",
      description: "Manage customer payments."
    },
    "/pending": {
      title: "Pending Amount",
      description: "Track pending customer payments."
    },
    "/expenses": {
      title: "Expense Management",
      description: "Track tractor-wise expenses."
    },
    "/reports": {
      title: "Reports & History",
      description: "View your business reports and history."
    },
    "/whatsapp-bill": {
      title: "WhatsApp Bill",
      description: "Manage and share customer bills."
    }
  };

  const currentPage = pageDetails[location.pathname] || {
    title: "Tractor Hishob",
    description: "Manage your tractor business efficiently."
  };

  return (
    <header className="top-header">
      <div className="header-title">
        <button
          className="mobile-menu-btn"
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          ☰
        </button>

        <div>
          <h2>{currentPage.title}</h2>
          <p>{currentPage.description}</p>
        </div>
      </div>

      <div className="header-right">
        <button
          className="notification-btn"
          type="button"
          aria-label="Notifications"
        >
          🔔
        </button>

        <div className="header-profile">
          <div className="profile-avatar">O</div>
          <span>Owner</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
