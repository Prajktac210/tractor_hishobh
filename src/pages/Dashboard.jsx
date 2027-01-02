
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
  LineChart,
  Line
} from "recharts";

import { getAllTractors } from "../services/api";

const Dashboard = () => {
  const navigate = useNavigate();

  const [tractors, setTractors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTractors = async () => {
      try {
        setLoading(true);

        const response = await getAllTractors();

        setTractors(response.data || []);
        setError("");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTractors();
  }, []);

  const totalTractors = tractors.length;

  const activeTractors = tractors.filter(
    (tractor) => tractor.status === "Active"
  ).length;

  const inactiveTractors = tractors.filter(
    (tractor) => tractor.status === "Inactive"
  ).length;

  const financialData = [
    { month: "Jan", income: 0, expenses: 0, profit: 0 },
    { month: "Feb", income: 0, expenses: 0, profit: 0 },
    { month: "Mar", income: 0, expenses: 0, profit: 0 },
    { month: "Apr", income: 0, expenses: 0, profit: 0 },
    { month: "May", income: 0, expenses: 0, profit: 0 },
    { month: "Jun", income: 0, expenses: 0, profit: 0 }
  ];

  const stats = [
    {
      title: "Total Tractors",
      value: loading ? "..." : totalTractors,
      icon: "🚜",
      color: "blue"
    },
    {
      title: "Total Customers",
      value: "0",
      icon: "👥",
      color: "purple"
    },
    {
      title: "Total Income",
      value: "₹0",
      icon: "💰",
      color: "green"
    },
    {
      title: "Pending Amount",
      value: "₹0",
      icon: "⏳",
      color: "orange"
    }
  ];

  const financialStats = [
    { title: "Total Income", value: "₹0", icon: "📈", color: "green" },
    { title: "Total Expenses", value: "₹0", icon: "📉", color: "orange" },
    { title: "Net Profit / Loss", value: "₹0", icon: "💹", color: "blue" }
  ];

  return (
    <div className="dashboard-content">

      <div className="welcome-section">
        <div>
          <h1>Welcome Back, Owner! 👋</h1>
          <p>Here's what's happening with your tractor business today.</p>
        </div>

        <button
          className="add-work-btn"
          type="button"
          onClick={() => navigate("/add-work")}
        >
          + Add New Work
        </button>
      </div>

      {error && (
        <p style={{ color: "red", marginBottom: "15px" }}>
          Tractor Data Error: {error}
        </p>
      )}

      <div className="stats-grid">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.title}>
            <div className={`stat-icon ${stat.color}`}>
              {stat.icon}
            </div>

            <div>
              <p>{stat.title}</p>
              <h2>{stat.value}</h2>
            </div>
          </div>
        ))}
      </div>

      <h2 className="section-title">Financial Overview</h2>

      <div className="stats-grid">
        {financialStats.map((stat) => (
          <div className="stat-card" key={stat.title}>
            <div className={`stat-icon ${stat.color}`}>
              {stat.icon}
            </div>

            <div>
              <p>{stat.title}</p>
              <h2>{stat.value}</h2>
            </div>
          </div>
        ))}
      </div>

      <h2 className="section-title">Business Analytics</h2>

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <h3>Income vs Expenses</h3>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={financialData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />

              <Bar dataKey="income" name="Income" fill="#16a34a" />
              <Bar dataKey="expenses" name="Expenses" fill="#f97316" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="dashboard-card">
          <h3>Profit / Loss Analysis</h3>

          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={financialData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />

              <Area
                type="monotone"
                dataKey="profit"
                name="Profit / Loss"
                stroke="#2563eb"
                fill="#93c5fd"
                fillOpacity={0.5}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

      </div>

      <div className="dashboard-card growth-card">
        <h3>Business Growth</h3>

        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={financialData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Legend />

            <Line
              type="monotone"
              dataKey="income"
              name="Income Growth"
              stroke="#16a34a"
              strokeWidth={3}
            />

            <Line
              type="monotone"
              dataKey="expenses"
              name="Expense Growth"
              stroke="#f97316"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <h3>Recent Activities</h3>

          <p className="empty-message">
            No recent activities available.
          </p>
        </div>

        <div className="dashboard-card">
          <h3>Tractor Overview</h3>

          <div className="tractor-overview">
            <div>
              <span>Total Tractors</span>
              <strong>{loading ? "..." : totalTractors}</strong>
            </div>

            <div>
              <span>Active Tractors</span>
              <strong>{loading ? "..." : activeTractors}</strong>
            </div>

            <div>
              <span>Inactive Tractors</span>
              <strong>{loading ? "..." : inactiveTractors}</strong>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;
