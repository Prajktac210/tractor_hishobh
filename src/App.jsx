
import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Tractors from "./pages/Tractors";
import Auth from "./pages/Auth";
import Customers from "./pages/Customers";
import AddWork from "./pages/AddWork";
import CustomerHistory from "./pages/CustomerHistory";
import Payments from "./pages/Payments";
import Pending from "./pages/Pending";
import Expenses from "./pages/Expenses";

import "./App.css";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  return token ? children : <Navigate to="/login" replace />;
}

function DashboardLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="app-layout">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />

      <main className="main-content">
        <Header
          onMenuClick={() => setIsSidebarOpen(true)}
        />
        {children}
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Auth />} />

        <Route path="/dashboard" element={
          <ProtectedRoute>
            <DashboardLayout><Dashboard /></DashboardLayout>
          </ProtectedRoute>
        } />

        <Route path="/tractors" element={
          <ProtectedRoute>
            <DashboardLayout><Tractors /></DashboardLayout>
          </ProtectedRoute>
        } />

        <Route path="/customers" element={
          <ProtectedRoute>
            <DashboardLayout><Customers /></DashboardLayout>
          </ProtectedRoute>
        } />

        <Route path="/customers/:id/history" element={
          <ProtectedRoute>
            <DashboardLayout><CustomerHistory /></DashboardLayout>
          </ProtectedRoute>
        } />

        <Route path="/add-work" element={
          <ProtectedRoute>
            <DashboardLayout><AddWork /></DashboardLayout>
          </ProtectedRoute>
        } />

        <Route path="/payments" element={
          <ProtectedRoute>
            <DashboardLayout><Payments /></DashboardLayout>
          </ProtectedRoute>
        } />

        <Route path="/pending" element={
          <ProtectedRoute>
            <DashboardLayout><Pending /></DashboardLayout>
          </ProtectedRoute>
        } />

        <Route path="/expenses" element={
          <ProtectedRoute>
            <DashboardLayout><Expenses /></DashboardLayout>
          </ProtectedRoute>
        } />

        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
