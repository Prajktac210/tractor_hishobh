
import React, { useEffect, useState } from "react";
import {
  addWork,
  getAllCustomers,
  getAllTractors
} from "../services/api";

function AddWork() {
  const [customers, setCustomers] = useState([]);
  const [tractors, setTractors] = useState([]);

  const [customerSearch, setCustomerSearch] = useState("");
  const [showCustomerList, setShowCustomerList] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [timeUnit, setTimeUnit] = useState("Hours");
  const [acreUnit, setAcreUnit] = useState("Custom");

  const [formData, setFormData] = useState({
    customerId: "",
    tractorId: "",
    workDate: new Date().toISOString().split("T")[0],
    workType: "Hourly",
    quantity: "",
    rate: "",
    description: ""
  });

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

  const selectedCustomer = customers.find(
    (customer) => customer._id === formData.customerId
  );

  const filteredCustomers = customers.filter((customer) => {
    const search = customerSearch.toLowerCase().trim();

    return (
      customer.customerName?.toLowerCase().includes(search) ||
      customer.mobileNumber?.includes(search) ||
      customer.village?.toLowerCase().includes(search)
    );
  });

  const selectCustomer = (customer) => {
    setFormData((prev) => ({
      ...prev,
      customerId: customer._id
    }));

    setCustomerSearch(
      `${customer.customerName} - ${customer.mobileNumber}`
    );

    setShowCustomerList(false);
    setError("");
    setSuccess("");
  };

  const handleCustomerSearch = (value) => {
    setCustomerSearch(value);

    setFormData((prev) => ({
      ...prev,
      customerId: ""
    }));

    setShowCustomerList(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setError("");
    setSuccess("");
  };

  const quantityInHours =
    formData.workType === "Hourly" && timeUnit === "Minutes"
      ? Number(formData.quantity || 0) / 60
      : Number(formData.quantity || 0);

  const totalAmount =
    quantityInHours * Number(formData.rate || 0);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      await addWork({
        ...formData,
        quantity: quantityInHours,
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

      setCustomerSearch("");
      setShowCustomerList(false);
      setTimeUnit("Hours");
      setAcreUnit("Custom");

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
    <div className="page-container add-work-page">

      <div className="page-heading">
        <div>
          <h2>Add New Work</h2>
          <p>Record tractor work and calculate total charges.</p>
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      <div className="table-container customer-form add-work-form">

        <form onSubmit={handleSubmit}>

          <div className="form-grid">

            {/* CUSTOMER SEARCH */}
            <div className="customer-search-wrapper">
              <label>Select Customer</label>

              <input
                type="text"
                value={customerSearch}
                onChange={(e) =>
                  handleCustomerSearch(e.target.value)
                }
                onFocus={() => setShowCustomerList(true)}
                placeholder="Search name, mobile or village..."
                autoComplete="off"
                required={!formData.customerId}
              />

              {showCustomerList && (
                <div className="add-work-customer-list">

                  {filteredCustomers.length === 0 ? (
                    <p className="no-customer-found">
                      No customer found.
                    </p>
                  ) : (
                    filteredCustomers.map((customer) => (
                      <div
                        key={customer._id}
                        className="add-work-customer-item"
                        onMouseDown={() => selectCustomer(customer)}
                      >
                        <strong>{customer.customerName}</strong>

                        <div>
                          {customer.mobileNumber}
                          {customer.village
                            ? ` | ${customer.village}`
                            : ""}
                        </div>
                      </div>
                    ))
                  )}

                </div>
              )}

              {selectedCustomer && (
                <p className="customer-selected-message">
                  ✓ Customer Selected
                </p>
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
            </div>

            {/* DATE */}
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
                onChange={(e) => {
                  handleChange(e);
                  setTimeUnit("Hours");
                  setAcreUnit("Custom");
                }}
              >
                <option value="Hourly">Hourly</option>
                <option value="Per Acre">Per Acre</option>
              </select>
            </div>

            {/* TIME UNIT */}
            {formData.workType === "Hourly" && (
              <div>
                <label>Work Time Unit</label>

                <select
                  value={timeUnit}
                  onChange={(e) => {
                    setTimeUnit(e.target.value);
                    setFormData((prev) => ({
                      ...prev,
                      quantity: ""
                    }));
                  }}
                >
                  <option value="Hours">Hours</option>
                  <option value="Minutes">Minutes</option>
                </select>
              </div>
            )}

            {/* ACRE UNIT */}
            {formData.workType === "Per Acre" && (
              <div>
                <label>Select Acre Quantity</label>

                <select
                  value={acreUnit}
                  onChange={(e) => {
                    const value = e.target.value;
                    setAcreUnit(value);

                    setFormData((prev) => ({
                      ...prev,
                      quantity:
                        value === "Custom" ? "" : value
                    }));
                  }}
                >
                  <option value="Custom">Custom Quantity</option>
                  <option value="0.25">पाव एकर (0.25)</option>
                  <option value="0.5">अर्धा एकर (0.50)</option>
                  <option value="0.75">पाऊण एकर (0.75)</option>
                  <option value="1">1 एकर</option>
                  <option value="1.5">दीड एकर (1.50)</option>
                  <option value="2">2 एकर</option>
                </select>
              </div>
            )}

            {/* QUANTITY */}
            <div>
              <label>
                {formData.workType === "Hourly"
                  ? `Total ${timeUnit}`
                  : "Total Acres"}
              </label>

              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                min={
                  timeUnit === "Minutes" &&
                  formData.workType === "Hourly"
                    ? "1"
                    : "0.01"
                }
                step={
                  timeUnit === "Minutes" &&
                  formData.workType === "Hourly"
                    ? "1"
                    : "any"
                }
                placeholder={
                  formData.workType === "Hourly"
                    ? `Enter total ${timeUnit.toLowerCase()}`
                    : "Enter total acres"
                }
                readOnly={
                  formData.workType === "Per Acre" &&
                  acreUnit !== "Custom"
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

            {/* MINUTES CONVERSION */}
            {formData.workType === "Hourly" &&
              timeUnit === "Minutes" &&
              Number(formData.quantity) > 0 && (
                <div className="full-width">
                  <p className="work-info-message">
                    {formData.quantity} Minutes ={" "}
                    {quantityInHours.toFixed(4)} Hours
                  </p>
                </div>
              )}

            {/* ACRE INFO */}
            {formData.workType === "Per Acre" &&
              Number(formData.quantity) > 0 && (
                <div className="full-width">
                  <p className="work-info-message">
                    Total Area: {Number(formData.quantity).toFixed(2)} Acres
                  </p>
                </div>
              )}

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

            {/* TOTAL */}
            <div className="full-width">
              <div className="add-work-total">
                <span>Total Amount</span>
                <h3>₹{totalAmount.toFixed(2)}</h3>
              </div>
            </div>

          </div>

          <button type="submit" className="add-btn save-work-btn">
            Save Work
          </button>

        </form>
      </div>
    </div>
  );
}

export default AddWork;
