
import React, { useEffect, useState } from "react";
import {
  getAllTractors,
  addTractor,
  updateTractor,
  deleteTractor
} from "../services/api";

const emptyForm = {
  tractorName: "",
  brand: "",
  model: "",
  registrationNumber: "",
  horsepower: "",
  purchaseDate: "",
  status: "Active"
};

function Tractors() {
  const [tractors, setTractors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState(emptyForm);

  const fetchTractors = async () => {
    try {
      setLoading(true);
      const result = await getAllTractors();
      setTractors(result.data || []);
      setError("");
    } catch (err) {
      setError(err.message || "Unable to load tractors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTractors();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEdit = (tractor) => {
    setEditingId(tractor._id);

    setFormData({
      tractorName: tractor.tractorName || "",
      brand: tractor.brand || "",
      model: tractor.model || "",
      registrationNumber: tractor.registrationNumber || "",
      horsepower: tractor.horsepower ?? "",
      purchaseDate: tractor.purchaseDate
        ? tractor.purchaseDate.substring(0, 10)
        : "",
      status: tractor.status || "Active"
    });

    setShowForm(true);
    setError("");
    setSuccess("");
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const tractorData = {
        ...formData,
        horsepower: formData.horsepower
          ? Number(formData.horsepower)
          : undefined
      };

      if (editingId) {
        const result = await updateTractor(editingId, tractorData);

        setTractors((prev) =>
          prev.map((tractor) =>
            tractor._id === editingId ? result.data : tractor
          )
        );

        setSuccess("Tractor Updated Successfully!");
      } else {
        const result = await addTractor(tractorData);

        setTractors((prev) => [result.data, ...prev]);
        setSuccess("Tractor Added Successfully!");
      }

      setShowForm(false);
      setEditingId(null);
      setFormData(emptyForm);

    } catch (err) {
      setError(err.message || "Unable to save tractor");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this tractor?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await deleteTractor(id);

      setTractors((prev) =>
        prev.filter((tractor) => tractor._id !== id)
      );

      setSuccess("Tractor Deleted Successfully!");

    } catch (err) {
      setError(err.message || "Unable to delete tractor");
    }
  };

  const openAddForm = () => {
    if (showForm) {
      handleCancel();
    } else {
      setEditingId(null);
      setFormData(emptyForm);
      setShowForm(true);
      setError("");
      setSuccess("");
    }
  };

  return (
    <div className="page-content">

      <div className="page-header">
        <div>
          <h2>Tractor Management</h2>
          <p>Manage all your tractors in one place.</p>
        </div>

        <button
          className="add-work-btn"
          type="button"
          onClick={openAddForm}
        >
          {showForm ? "Cancel" : "+ Add New Tractor"}
        </button>
      </div>

      {success && <p className="success-message">{success}</p>}
      {error && <p className="error-message">{error}</p>}

      {showForm && (
        <div className="tractor-card add-tractor-form">
          <h3>{editingId ? "Edit Tractor" : "Add New Tractor"}</h3>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">

              <div className="form-group">
                <label>Tractor Name *</label>
                <input
                  type="text"
                  name="tractorName"
                  value={formData.tractorName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Brand *</label>
                <input
                  type="text"
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Model *</label>
                <input
                  type="text"
                  name="model"
                  value={formData.model}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Registration Number *</label>
                <input
                  type="text"
                  name="registrationNumber"
                  value={formData.registrationNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Horsepower (HP)</label>
                <input
                  type="number"
                  name="horsepower"
                  value={formData.horsepower}
                  onChange={handleChange}
                  min="1"
                />
              </div>

              <div className="form-group">
                <label>Purchase Date</label>
                <input
                  type="date"
                  name="purchaseDate"
                  value={formData.purchaseDate}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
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

            </div>

            <button
              type="submit"
              className="add-work-btn"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Tractor"
                  : "Save Tractor"}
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
        <h3>All Tractors ({tractors.length})</h3>

        {loading && <p>Loading tractors...</p>}

        {!loading && tractors.length === 0 && (
          <p>No tractors available. Add your first tractor.</p>
        )}

        {!loading && tractors.length > 0 && (
          <>
            {/* Desktop Table */}
            <div className="table-container tractor-desktop-table">
              <table>
                <thead>
                  <tr>
                    <th>Tractor Name</th>
                    <th>Brand</th>
                    <th>Model</th>
                    <th>Registration No.</th>
                    <th>HP</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {tractors.map((tractor) => (
                    <tr key={tractor._id}>
                      <td>{tractor.tractorName}</td>
                      <td>{tractor.brand}</td>
                      <td>{tractor.model}</td>
                      <td>{tractor.registrationNumber}</td>
                      <td>{tractor.horsepower || "-"}</td>
                      <td>{tractor.status}</td>

                      <td>
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(tractor)}
                        >
                          ✏️ Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(tractor._id)}
                        >
                          🗑️ Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Tractor Cards */}
            <div className="tractor-mobile-cards">
              {tractors.map((tractor) => (
                <div className="mobile-tractor-card" key={tractor._id}>
                  <div className="mobile-tractor-heading">
                    <div>
                      <h4>{tractor.tractorName}</h4>
                      <p>{tractor.brand} {tractor.model}</p>
                    </div>

                    <span
                      className={`tractor-status ${
                        tractor.status === "Active" ? "active" : "inactive"
                      }`}
                    >
                      {tractor.status}
                    </span>
                  </div>

                  <div className="mobile-tractor-details">
                    <div>
                      <span>Registration No.</span>
                      <strong>{tractor.registrationNumber}</strong>
                    </div>

                    <div>
                      <span>Horsepower</span>
                      <strong>{tractor.horsepower || "-"} HP</strong>
                    </div>

                    <div>
                      <span>Purchase Date</span>
                      <strong>
                        {tractor.purchaseDate
                          ? tractor.purchaseDate.substring(0, 10)
                          : "-"}
                      </strong>
                    </div>
                  </div>

                  <div className="mobile-tractor-actions">
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(tractor)}
                    >
                      ✏️ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(tractor._id)}
                    >
                      🗑️ Delete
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

export default Tractors;
