
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { icon: "⌂", name: "Dashboard", path: "/dashboard" },
    { icon: "🚜", name: "Tractor Management", path: "/tractors" },
    { icon: "👥", name: "Customer Management", path: "/customers" },
    { icon: "➕", name: "Add Work", path: "/add-work" },
    { icon: "💰", name: "Payment Management", path: "/payments" },
    { icon: "📋", name: "Pending Amount", path: "/pending" },
    { icon: "📊", name: "Reports & History", path: "/reports" },
    { icon: "💬", name: "WhatsApp Bill", path: "/whatsapp-bill" }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-icon">🚜</span>
        <div>
          <h2>Tractor Hishob</h2>
          <p>Management System</p>
        </div>
      </div>

      <div className="menu-heading">MAIN MENU</div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <div
            className={`menu-item ${
              location.pathname === item.path ? "active" : ""
            }`}
            key={item.name}
            onClick={() => navigate(item.path)}
          >
            <span className="menu-icon">{item.icon}</span>
            <span>{item.name}</span>
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="profile-avatar">O</div>
        <div>
          <h4>Tractor Owner</h4>
          <p>Owner Account</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
