
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  addCustomer,
  getAllCustomers,
  updateCustomer,
  deleteCustomer
} from "../services/api";

function Customers() {
  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    customerName: "",
    mobileNumber: "",
    village: "",
    address: "",
    status: "Active"
  });

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const data = await getAllCustomers();
      setCustomers(data.customers || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const filteredCustomers = customers.filter((customer) => {
    const search = searchTerm.toLowerCase().trim();

    return (
      customer.customerName?.toLowerCase().includes(search) ||
      customer.mobileNumber?.includes(search) ||
      customer.village?.toLowerCase().includes(search)
    );
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setFormData({
      customerName: "",
      mobileNumber: "",
      village: "",
      address: "",
      status: "Active"
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      if (editingId) {
        await updateCustomer(editingId, formData);
        setSuccess("Customer Updated Successfully!");
      } else {
        await addCustomer(formData);
        setSuccess("Customer Added Successfully!");
      }

      resetForm();
      await fetchCustomers();
    } catch (error) {
      setError(error.message);
    }
  };

  const handleEdit = (customer) => {
    setFormData({
      customerName: customer.customerName || "",
      mobileNumber: customer.mobileNumber || "",
      village: customer.village || "",
      address: customer.address || "",
      status: customer.status || "Active"
    });

    setEditingId(customer._id);
    setShowForm(true);
    setError("");
    setSuccess("");
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmDelete) return;

    try {
      setError("");
      setSuccess("");

      await deleteCustomer(id);
      setSuccess("Customer Deleted Successfully!");
      await fetchCustomers();
    } catch (error) {
      setError(error.message);
    }
  };

  const activeCustomers = customers.filter(
    (customer) => customer.status === "Active"
  ).length;

  return (
    <div className="page-container">

      <div className="page-heading">
        <div>
          <h2>Customer Management</h2>
          <p>Manage your tractor customers and their details.</p>
        </div>

        <button
          className="add-btn"
          onClick={() => {
            if (showForm) {
              resetForm();
            } else {
              setEditingId(null);
              setFormData({
                customerName: "",
                mobileNumber: "",
                village: "",
                address: "",
                status: "Active"
              });
              setShowForm(true);
            }

            setError("");
            setSuccess("");
          }}
        >
          + Add Customer
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      {showForm && (
        <div className="table-container customer-form">
          <h3>{editingId ? "Edit Customer" : "Add New Customer"}</h3>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">

              <div>
                <label>Customer Name</label>
                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  placeholder="Enter customer name"
                  required
                />
              </div>

              <div>
                <label>Mobile Number</label>
                <input
                  type="tel"
                  name="mobileNumber"
                  value={formData.mobileNumber}
                  onChange={handleChange}
                  placeholder="Enter mobile number"
                  pattern="[0-9]{10}"
                  maxLength="10"
                  required
                />
              </div>

              <div>
                <label>Village</label>
                <input
                  type="text"
                  name="village"
                  value={formData.village}
                  onChange={handleChange}
                  placeholder="Enter village"
                />
              </div>

              <div>
                <label>Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="full-width">
                <label>Address</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter complete address"
                />
              </div>

            </div>

            <button type="submit" className="add-btn">
              {editingId ? "Update Customer" : "Save Customer"}
            </button>

            <button
              type="button"
              className="cancel-btn"
              onClick={resetForm}
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      <div className="stats-container">
        <div className="stat-card">
          <h3>Total Customers</h3>
          <h2>{customers.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Active Customers</h3>
          <h2>{activeCustomers}</h2>
        </div>

        <div className="stat-card">
          <h3>Pending Amount</h3>
          <h2>₹0</h2>
        </div>
      </div>

      <div className="table-container">
        <h3>Customer List</h3>

        <div className="customer-search">
          <span>🔍</span>

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, mobile number or village..."
          />

          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
            >
              ✕
            </button>
          )}
        </div>

        <p className="customer-count">
          Showing {filteredCustomers.length} of {customers.length} customers
        </p>

        {loading ? (
          <p>Loading customers...</p>
        ) : filteredCustomers.length === 0 ? (
          <p className="customer-empty">
            {searchTerm
              ? "No matching customer found."
              : "No customers found."}
          </p>
        ) : (
          <>
            {/* DESKTOP TABLE */}
            <div className="customer-desktop-table">
              <table>
                <thead>
                  <tr>
                    <th>Customer Name</th>
                    <th>Mobile Number</th>
                    <th>Village</th>
                    <th>Total Work</th>
                    <th>Pending Amount</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCustomers.map((customer) => (
                    <tr key={customer._id}>
                      <td>{customer.customerName}</td>
                      <td>{customer.mobileNumber}</td>
                      <td>{customer.village || "-"}</td>
                      <td>-</td>
                      <td>₹0</td>
                      <td>{customer.status}</td>
                      <td>
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(customer)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(customer._id)}
                        >
                          Delete
                        </button>

                        <button
                          className="add-btn"
                          onClick={() =>
                            navigate(`/customers/${customer._id}/history`)
                          }
                        >
                          View History
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* MOBILE CUSTOMER CARDS */}
            <div className="customer-mobile-cards">
              {filteredCustomers.map((customer) => (
                <div className="mobile-customer-card" key={customer._id}>

                  <div className="mobile-customer-heading">
                    <div>
                      <h4>{customer.customerName}</h4>
                      <p>{customer.village || "Village not added"}</p>
                    </div>

                    <span
                      className={`customer-status ${
                        customer.status === "Active"
                          ? "active"
                          : "inactive"
                      }`}
                    >
                      {customer.status}
                    </span>
                  </div>

                  <div className="mobile-customer-details">
                    <div>
                      <span>Mobile Number</span>
                      <strong>{customer.mobileNumber}</strong>
                    </div>

                    <div>
                      <span>Total Work</span>
                      <strong>-</strong>
                    </div>

                    <div>
                      <span>Pending Amount</span>
                      <strong>₹0</strong>
                    </div>

                    <div>
                      <span>Address</span>
                      <strong>{customer.address || "-"}</strong>
                    </div>
                  </div>

                  <div className="mobile-customer-actions">
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(customer)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(customer._id)}
                    >
                      Delete
                    </button>

                    <button
                      className="add-btn"
                      onClick={() =>
                        navigate(`/customers/${customer._id}/history`)
                      }
                    >
                      View History
                    </button>
                  </div>

                </div>
              ))}
            </div>
          </>
        )}
      </div>

    </div>
  );
}

export default Customers;
