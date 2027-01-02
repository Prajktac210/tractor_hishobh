
import React, { useEffect, useState } from "react";
import {
  getAllTractors,
  addExpense,
  getAllExpenses,
  updateExpense,
  deleteExpense
} from "../services/api";

const emptyForm = {
  tractorId: "",
  expenseDate: new Date().toISOString().substring(0, 10),
  expenseType: "Diesel",
  amount: "",
  description: ""
};

function Expenses() {
  const [tractors, setTractors] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState(emptyForm);

  const fetchData = async () => {
    try {
      setLoading(true);

      const [tractorRes, expenseRes] = await Promise.all([
        getAllTractors(),
        getAllExpenses()
      ]);

      setTractors(tractorRes.data || []);
      setExpenses(expenseRes.expenses || []);
      setError("");
    } catch (err) {
      setError(err.message || "Unable to load expenses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEdit = (expense) => {
    setEditingId(expense._id);

    setFormData({
      tractorId: expense.tractorId?._id || expense.tractorId || "",
      expenseDate: expense.expenseDate
        ? expense.expenseDate.substring(0, 10)
        : "",
      expenseType: expense.expenseType || "Other",
      amount: expense.amount ?? "",
      description: expense.description || ""
    });

    setShowForm(true);
    setError("");
    setSuccess("");
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      ...emptyForm,
      expenseDate: new Date().toISOString().substring(0, 10)
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const expenseData = {
        ...formData,
        amount: Number(formData.amount)
      };

      if (editingId) {
        await updateExpense(editingId, expenseData);
        setSuccess("Expense Updated Successfully!");
      } else {
        await addExpense(expenseData);
        setSuccess("Expense Added Successfully!");
      }

      setShowForm(false);
      setEditingId(null);
      setFormData({
        ...emptyForm,
        expenseDate: new Date().toISOString().substring(0, 10)
      });

      await fetchData();

    } catch (err) {
      setError(err.message || "Unable to save expense");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await deleteExpense(id);

      setExpenses((prev) =>
        prev.filter((expense) => expense._id !== id)
      );

      setSuccess("Expense Deleted Successfully!");
    } catch (err) {
      setError(err.message || "Unable to delete expense");
    }
  };

  const totalExpense = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount || 0),
    0
  );

  const tractorExpense = (tractorId) =>
    expenses
      .filter(
        (expense) =>
          String(expense.tractorId?._id || expense.tractorId) ===
          String(tractorId)
      )
      .reduce(
        (sum, expense) => sum + Number(expense.amount || 0),
        0
      );

  return (
    <div className="page-content">

      <div className="page-header">
        <div>
          <h2>Expense Management</h2>
          <p>Manage separate expenses for each tractor.</p>
        </div>

        <button
          className="add-work-btn"
          onClick={() => {
            if (showForm) {
              handleCancel();
            } else {
              setEditingId(null);
              setFormData({
                ...emptyForm,
                expenseDate: new Date().toISOString().substring(0, 10)
              });
              setShowForm(true);
              setError("");
              setSuccess("");
            }
          }}
        >
          {showForm ? "Cancel" : "+ Add New Expense"}
        </button>
      </div>

      {success && <p className="success-message">{success}</p>}
      {error && <p className="error-message">{error}</p>}

      <div className="stats-container">
        <div className="stat-card">
          <h4>Total Expenses</h4>
          <h2>₹{totalExpense.toLocaleString("en-IN")}</h2>
        </div>

        <div className="stat-card">
          <h4>Total Expense Records</h4>
          <h2>{expenses.length}</h2>
        </div>

        <div className="stat-card">
          <h4>Total Tractors</h4>
          <h2>{tractors.length}</h2>
        </div>
      </div>

      {showForm && (
        <div className="tractor-card add-tractor-form">
          <h3>{editingId ? "Edit Expense" : "Add New Expense"}</h3>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">

              <div className="form-group">
                <label>Select Tractor *</label>
                <select
                  name="tractorId"
                  value={formData.tractorId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Tractor</option>
                  {tractors.map((tractor) => (
                    <option key={tractor._id} value={tractor._id}>
                      {tractor.tractorName} - {tractor.registrationNumber}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Expense Type *</label>
                <select
                  name="expenseType"
                  value={formData.expenseType}
                  onChange={handleChange}
                  required
                >
                  <option value="Diesel">Diesel</option>
                  <option value="Repair">Repair</option>
                  <option value="Servicing">Servicing</option>
                  <option value="Insurance">Insurance</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Expense Date *</label>
                <input
                  type="date"
                  name="expenseDate"
                  value={formData.expenseDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Amount (₹) *</label>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  min="1"
                  step="0.01"
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter expense details"
                />
              </div>

            </div>

            <button
              type="submit"
              className="add-work-btn"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Expense"
                  : "Save Expense"}
            </button>

            <button
              type="button"
              className="cancel-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      <div className="tractor-card">
        <h3>Tractor-wise Expense Summary</h3>

        {tractors.length === 0 ? (
          <p>No tractors available.</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Tractor</th>
                  <th>Registration Number</th>
                  <th>Total Expense</th>
                </tr>
              </thead>

              <tbody>
                {tractors.map((tractor) => (
                  <tr key={tractor._id}>
                    <td>{tractor.tractorName}</td>
                    <td>{tractor.registrationNumber}</td>
                    <td>
                      <strong>
                        ₹{tractorExpense(tractor._id).toLocaleString("en-IN")}
                      </strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="tractor-card">
        <h3>All Expenses ({expenses.length})</h3>

        {loading && <p>Loading expenses...</p>}

        {!loading && expenses.length === 0 && (
          <p>No expenses available. Add your first expense.</p>
        )}

        {!loading && expenses.length > 0 && (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Tractor</th>
                  <th>Expense Type</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {expenses.map((expense) => (
                  <tr key={expense._id}>
                    <td>
                      {expense.tractorId?.tractorName || "Unknown"}
                    </td>

                    <td>{expense.expenseType}</td>

                    <td>
                      {expense.expenseDate
                        ? new Date(expense.expenseDate).toLocaleDateString("en-IN")
                        : "-"}
                    </td>

                    <td>
                      ₹{Number(expense.amount).toLocaleString("en-IN")}
                    </td>

                    <td>{expense.description || "-"}</td>

                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(expense)}
                      >
                        ✏️ Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(expense._id)}
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}

export default Expenses;
