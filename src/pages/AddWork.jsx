
import React, { useEffect, useState } from "react";
import {
  addWork,
  getAllCustomers,
  getAllTractors
} from "../services/api";

function AddWork() {
  const [customers, setCustomers] = useState([]);
  const [tractors, setTractors] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    customerId: "",
    tractorId: "",
    workDate: new Date().toISOString().split("T")[0],
    workType: "Hourly",
    quantity: "",
    rate: "",
    description: ""
  });

  // FETCH CUSTOMERS AND TRACTORS
  useEffect(() => {
    const fetchData = async () => {
      try {
        const customerData = await getAllCustomers();
        const tractorData = await getAllTractors();

        setCustomers(customerData.customers || []);
        setTractors(tractorData.data || []);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setError("");
    setSuccess("");
  };

  // AUTOMATIC TOTAL CALCULATION
  const totalAmount =
    Number(formData.quantity || 0) *
    Number(formData.rate || 0);

  // SAVE WORK
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      await addWork({
        ...formData,
        quantity: Number(formData.quantity),
        rate: Number(formData.rate)
      });

      setSuccess("Work Added Successfully!");

      setFormData({
        customerId: "",
        tractorId: "",
        workDate: new Date().toISOString().split("T")[0],
        workType: "Hourly",
        quantity: "",
        rate: "",
        description: ""
      });

    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        Loading customers and tractors...
      </div>
    );
  }

  return (
    <div className="page-container">

      <div className="page-heading">
        <div>
          <h2>Add New Work</h2>
          <p>Record tractor work and calculate total charges.</p>
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      <div className="table-container customer-form">

        <form onSubmit={handleSubmit}>

          <div className="form-grid">

            {/* CUSTOMER */}
            <div>
              <label>Select Customer</label>

              <select
                name="customerId"
                value={formData.customerId}
                onChange={handleChange}
                required
              >
                <option value="">Select Customer</option>

                {customers.map((customer) => (
                  <option key={customer._id} value={customer._id}>
                    {customer.customerName}
                  </option>
                ))}
              </select>

              {customers.length === 0 && (
                <small>No customers available. Add a customer first.</small>
              )}
            </div>

            {/* TRACTOR */}
            <div>
              <label>Select Tractor</label>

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

              {tractors.length === 0 && (
                <small>No tractors available. Add a tractor first.</small>
              )}
            </div>

            {/* WORK DATE */}
            <div>
              <label>Work Date</label>

              <input
                type="date"
                name="workDate"
                value={formData.workDate}
                onChange={handleChange}
                required
              />
            </div>

            {/* WORK TYPE */}
            <div>
              <label>Calculation Method</label>

              <select
                name="workType"
                value={formData.workType}
                onChange={handleChange}
              >
                <option value="Hourly">Hourly</option>
                <option value="Per Acre">Per Acre</option>
              </select>
            </div>

            {/* QUANTITY */}
            <div>
              <label>
                {formData.workType === "Hourly"
                  ? "Total Hours"
                  : "Total Acres"}
              </label>

              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                min="0.01"
                step="any"
                placeholder={
                  formData.workType === "Hourly"
                    ? "Enter total hours"
                    : "Enter total acres"
                }
                required
              />
            </div>

            {/* RATE */}
            <div>
              <label>
                Rate per {formData.workType === "Hourly" ? "Hour" : "Acre"} (₹)
              </label>

              <input
                type="number"
                name="rate"
                value={formData.rate}
                onChange={handleChange}
                min="0"
                step="any"
                placeholder="Enter rate"
                required
              />
            </div>

            {/* DESCRIPTION */}
            <div className="full-width">
              <label>Work Description</label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter work details"
              />
            </div>

            {/* TOTAL AMOUNT */}
            <div className="full-width">
              <h3>
                Total Amount: ₹{totalAmount.toFixed(2)}
              </h3>
            </div>

          </div>

          <button type="submit" className="add-btn">
            Save Work
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddWork;
