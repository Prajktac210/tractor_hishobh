
import React, { useEffect, useState } from "react";
import {
  getAllCustomers,
  getAllWorks,
  getAllPayments,
  addPayment
} from "../services/api";

function Payments() {
  const [customers, setCustomers] = useState([]);
  const [works, setWorks] = useState([]);
  const [payments, setPayments] = useState([]);

  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [selectedWork, setSelectedWork] = useState("");

  const [customerSearch, setCustomerSearch] = useState("");
  const [showCustomerList, setShowCustomerList] = useState(false);

  const [amount, setAmount] = useState("");
  const [paymentDate, setPaymentDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [note, setNote] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // FETCH DATA
  const fetchData = async () => {
    try {
      setLoading(true);

      const [customerData, workData, paymentData] = await Promise.all([
        getAllCustomers(),
        getAllWorks(),
        getAllPayments()
      ]);

      setCustomers(customerData.customers || []);
      setWorks(workData.works || []);
      setPayments(paymentData.payments || []);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // SEARCH CUSTOMERS
  const filteredCustomers = customers.filter((customer) => {
    const search = customerSearch.toLowerCase().trim();

    return (
      customer.customerName?.toLowerCase().includes(search) ||
      customer.mobileNumber?.includes(search) ||
      customer.village?.toLowerCase().includes(search)
    );
  });

  // SELECT CUSTOMER
  const selectCustomer = (customer) => {
    setSelectedCustomer(customer._id);

    setCustomerSearch(
      `${customer.customerName} - ${customer.mobileNumber}`
    );

    setSelectedWork("");
    setAmount("");
    setError("");
    setSuccess("");
    setShowCustomerList(false);
  };

  // CUSTOMER WORKS
  const customerWorks = works.filter(
    (work) =>
      (work.customerId?._id || work.customerId) === selectedCustomer
  );

  // GET PAID AMOUNT
  const getPaidAmount = (workId) => {
    return payments
      .filter(
        (payment) =>
          (payment.workId?._id || payment.workId) === workId
      )
      .reduce(
        (total, payment) => total + Number(payment.amount || 0),
        0
      );
  };

  const currentWork = works.find(
    (work) => work._id === selectedWork
  );

  const totalBill = Number(currentWork?.totalAmount || 0);

  const receivedAmount = currentWork
    ? getPaidAmount(currentWork._id)
    : 0;

  const pendingAmount = Math.max(
    0,
    totalBill - receivedAmount
  );

  // CUSTOMER TOTALS
  const customerTotal = customerWorks.reduce(
    (total, work) => total + Number(work.totalAmount || 0),
    0
  );

  const customerReceived = customerWorks.reduce(
    (total, work) => total + getPaidAmount(work._id),
    0
  );

  const customerPending = Math.max(
    0,
    customerTotal - customerReceived
  );

  // ADD PAYMENT
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!selectedCustomer || !selectedWork) {
      setError("Please select customer and work.");
      return;
    }

    if (Number(amount) <= 0) {
      setError("Enter a valid payment amount.");
      return;
    }

    if (Number(amount) > pendingAmount) {
      setError(`Maximum pending amount is ₹${pendingAmount}`);
      return;
    }

    try {
      setSaving(true);

      await addPayment({
        customerId: selectedCustomer,
        workId: selectedWork,
        amount: Number(amount),
        paymentDate,
        paymentMethod,
        note
      });

      setSuccess("Payment Added Successfully!");

      setAmount("");
      setNote("");
      setSelectedWork("");

      await fetchData();

    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        Loading payment information...
      </div>
    );
  }

  return (
    <div className="page-container">

      {/* PAGE HEADING */}
      <div className="page-heading">
        <div>
          <h2>Payment Management</h2>
          <p>Manage customer payments and pending amounts.</p>
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      {/* SEARCHABLE CUSTOMER */}
      <div
        className="table-container customer-form"
        style={{ overflow: "visible" }}
      >
        <h3>Select Customer</h3>

        <div style={{ width: "100%" }}>

          <input
            type="text"
            value={customerSearch}
            onChange={(e) => {
              setCustomerSearch(e.target.value);
              setSelectedCustomer("");
              setSelectedWork("");
              setAmount("");
              setShowCustomerList(true);
              setError("");
              setSuccess("");
            }}
            onFocus={() => setShowCustomerList(true)}
            placeholder="Search customer name, mobile or village..."
            autoComplete="off"
            style={{
              width: "100%",
              boxSizing: "border-box"
            }}
          />

          {/* CUSTOMER LIST */}
          {showCustomerList && (
            <div
              style={{
                position: "relative",
                width: "100%",
                marginTop: "8px",
                background: "#fff",
                border: "1px solid #ddd",
                borderRadius: "8px",
                overflow: "visible",
                zIndex: 100,
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
              }}
            >
              {filteredCustomers.length === 0 ? (
                <p style={{ padding: "14px", margin: 0 }}>
                  No customer found.
                </p>
              ) : (
                filteredCustomers.map((customer) => (
                  <div
                    key={customer._id}
                    onMouseDown={() => selectCustomer(customer)}
                    style={{
                      padding: "14px 16px",
                      cursor: "pointer",
                      borderBottom: "1px solid #eee",
                      boxSizing: "border-box",
                      width: "100%"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "#f1f5ff";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "#fff";
                    }}
                  >
                    <strong
                      style={{
                        display: "block",
                        color: "#172033"
                      }}
                    >
                      {customer.customerName}
                    </strong>

                    <span
                      style={{
                        fontSize: "13px",
                        color: "#777"
                      }}
                    >
                      {customer.mobileNumber}
                      {customer.village
                        ? ` | ${customer.village}`
                        : ""}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {selectedCustomer && (
          <p style={{ color: "green", fontSize: "13px" }}>
            ✓ Customer Selected
          </p>
        )}
      </div>

      {/* CUSTOMER PAYMENT SUMMARY */}
      {selectedCustomer && (
        <>

          <div className="stats-container">

            <div className="stat-card">
              <h3>Total Bill</h3>
              <h2>₹{customerTotal.toLocaleString("en-IN")}</h2>
            </div>

            <div className="stat-card">
              <h3>Received Amount</h3>
              <h2>₹{customerReceived.toLocaleString("en-IN")}</h2>
            </div>

            <div className="stat-card">
              <h3>Pending Amount</h3>
              <h2>₹{customerPending.toLocaleString("en-IN")}</h2>
            </div>

          </div>

          {/* ADD PAYMENT FORM */}
          <div className="table-container customer-form">
            <h3>Receive Payment</h3>

            <form onSubmit={handleSubmit}>

              <div className="form-grid">

                <div>
                  <label>Select Work</label>

                  <select
                    value={selectedWork}
                    onChange={(e) => {
                      setSelectedWork(e.target.value);
                      setAmount("");
                      setError("");
                    }}
                    required
                  >
                    <option value="">Select Work</option>

                    {customerWorks.map((work) => {
                      const paid = getPaidAmount(work._id);

                      const pending = Math.max(
                        0,
                        Number(work.totalAmount) - paid
                      );

                      return (
                        <option
                          key={work._id}
                          value={work._id}
                          disabled={pending <= 0}
                        >
                          {new Date(work.workDate).toLocaleDateString("en-IN")}
                          {" - "}
                          {work.workType}
                          {" - Pending ₹"}
                          {pending}
                        </option>
                      );
                    })}
                  </select>
                </div>

                {selectedWork && (
                  <>
                    <div>
                      <label>Total Bill Amount</label>
                      <input value={`₹${totalBill}`} readOnly />
                    </div>

                    <div>
                      <label>Already Received</label>
                      <input value={`₹${receivedAmount}`} readOnly />
                    </div>

                    <div>
                      <label>Remaining Pending</label>
                      <input value={`₹${pendingAmount}`} readOnly />
                    </div>
                  </>
                )}

                <div>
                  <label>Payment Amount (₹)</label>

                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    min="0.01"
                    max={pendingAmount}
                    step="0.01"
                    placeholder="Enter received amount"
                    required
                  />
                </div>

                <div>
                  <label>Payment Date</label>

                  <input
                    type="date"
                    value={paymentDate}
                    onChange={(e) => setPaymentDate(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label>Payment Method</label>

                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  >
                    <option value="Cash">Cash</option>
                    <option value="UPI">UPI</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label>Note</label>

                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Optional note"
                  />
                </div>

              </div>

              <button
                type="submit"
                className="add-btn"
                disabled={saving || !selectedWork || pendingAmount <= 0}
              >
                {saving ? "Saving..." : "Receive Payment"}
              </button>

            </form>
          </div>

          {/* WORK PAYMENT DETAILS */}
          <div className="table-container">
            <h3>Customer Work Payments</h3>

            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Work Type</th>
                  <th>Total Bill</th>
                  <th>Received</th>
                  <th>Pending</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {customerWorks.length === 0 ? (
                  <tr>
                    <td colSpan="6">No work records found.</td>
                  </tr>
                ) : (
                  customerWorks.map((work) => {
                    const paid = getPaidAmount(work._id);

                    const pending = Math.max(
                      0,
                      Number(work.totalAmount) - paid
                    );

                    const status =
                      pending === 0
                        ? "Paid"
                        : paid > 0
                        ? "Partial"
                        : "Pending";

                    return (
                      <tr key={work._id}>
                        <td>
                          {new Date(work.workDate).toLocaleDateString("en-IN")}
                        </td>
                        <td>{work.workType}</td>
                        <td>₹{work.totalAmount}</td>
                        <td>₹{paid}</td>
                        <td>₹{pending}</td>
                        <td>{status}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* PAYMENT HISTORY */}
          <div className="table-container">
            <h3>Payment History</h3>

            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Payment Method</th>
                  <th>Note</th>
                </tr>
              </thead>

              <tbody>
                {payments.filter(
                  (payment) =>
                    (payment.customerId?._id || payment.customerId) === selectedCustomer
                ).length === 0 ? (
                  <tr>
                    <td colSpan="4">No payments received yet.</td>
                  </tr>
                ) : (
                  payments
                    .filter(
                      (payment) =>
                        (payment.customerId?._id || payment.customerId) === selectedCustomer
                    )
                    .map((payment) => (
                      <tr key={payment._id}>
                        <td>
                          {new Date(payment.paymentDate).toLocaleDateString("en-IN")}
                        </td>
                        <td>
                          ₹{Number(payment.amount).toLocaleString("en-IN")}
                        </td>
                        <td>{payment.paymentMethod}</td>
                        <td>{payment.note || "-"}</td>
                      </tr>
                    ))
                )}
              </tbody>
            </table>
          </div>

        </>
      )}

    </div>
  );
}

export default Payments;
