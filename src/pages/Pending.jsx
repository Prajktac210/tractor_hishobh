
import React, { useEffect, useState } from "react";
import {
  getAllCustomers,
  getAllWorks,
  getAllPayments
} from "../services/api";

function Pending() {
  const [pendingData, setPendingData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchPendingData();
  }, []);

  const fetchPendingData = async () => {
    try {
      setLoading(true);

      const [customerRes, workRes, paymentRes] = await Promise.all([
        getAllCustomers(),
        getAllWorks(),
        getAllPayments()
      ]);

      const customers = customerRes.customers || [];
      const works = workRes.works || [];
      const payments = paymentRes.payments || [];

      const customerSummary = {};

      works.forEach((work) => {
        const customerId = work.customerId?._id || work.customerId;

        const customer = customers.find(
          (c) => String(c._id) === String(customerId)
        );

        const customerName =
          customer?.customerName ||
          work.customerId?.customerName ||
          "Unknown";

        const customerMobile =
          customer?.mobileNumber ||
          work.customerId?.mobileNumber ||
          "";

        const customerVillage = customer?.village || "";

        const received = payments
          .filter(
            (p) =>
              String(p.workId?._id || p.workId) === String(work._id)
          )
          .reduce((sum, p) => sum + Number(p.amount || 0), 0);

        const total = Number(work.totalAmount || 0);
        const pending = Math.max(total - received, 0);

        if (!customerSummary[customerId]) {
          customerSummary[customerId] = {
            customerId,
            customerName,
            customerMobile,
            customerVillage,
            totalBill: 0,
            totalReceived: 0,
            totalPending: 0,
            pendingWorks: 0
          };
        }

        const summary = customerSummary[customerId];

        summary.totalBill += total;
        summary.totalReceived += received;
        summary.totalPending += pending;

        if (pending > 0) {
          summary.pendingWorks += 1;
        }
      });

      const result = Object.values(customerSummary).filter(
        (customer) => customer.totalPending > 0
      );

      setPendingData(result);
      setError("");
    } catch (err) {
      setError(err.message || "Failed to load pending amounts");
    } finally {
      setLoading(false);
    }
  };

  const filteredPendingData = pendingData.filter((customer) => {
    const search = searchTerm.toLowerCase().trim();

    return (
      customer.customerName.toLowerCase().includes(search) ||
      customer.customerMobile.includes(search) ||
      customer.customerVillage.toLowerCase().includes(search)
    );
  });

  const totalPending = filteredPendingData.reduce(
    (sum, customer) => sum + customer.totalPending,
    0
  );

  const totalReceived = filteredPendingData.reduce(
    (sum, customer) => sum + customer.totalReceived,
    0
  );

  const totalBill = filteredPendingData.reduce(
    (sum, customer) => sum + customer.totalBill,
    0
  );

  if (loading) {
    return (
      <div className="page-container">
        <h3>Loading Pending Amounts...</h3>
      </div>
    );
  }

  return (
    <div className="page-container pending-page">
      <div className="page-heading">
        <div>
          <h2>Pending Amount Management</h2>
          <p>Customer-wise pending payment details.</p>
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className="stats-container pending-stats">
        <div className="stat-card">
          <h4>Total Bill</h4>
          <h2>₹{totalBill.toLocaleString("en-IN")}</h2>
        </div>

        <div className="stat-card">
          <h4>Total Received</h4>
          <h2>₹{totalReceived.toLocaleString("en-IN")}</h2>
        </div>

        <div className="stat-card">
          <h4>Total Pending</h4>
          <h2>₹{totalPending.toLocaleString("en-IN")}</h2>
        </div>
      </div>

      <div className="table-container pending-details">
        <h3>Customer Pending Details</h3>

        <div className="pending-search">
          <div className="pending-search-input">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search customer name, mobile or village..."
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
              >
                Clear
              </button>
            )}
          </div>

          <p>
            Showing {filteredPendingData.length} of {pendingData.length} customers
          </p>
        </div>

        {filteredPendingData.length === 0 ? (
          <p className="pending-empty">
            {searchTerm
              ? "No matching customer found."
              : "No Pending Amount Found 🎉"}
          </p>
        ) : (
          <>
            <div className="pending-desktop-table">
              <table>
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Mobile</th>
                    <th>Total Bill</th>
                    <th>Received</th>
                    <th>Pending</th>
                    <th>Pending Works</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredPendingData.map((customer) => (
                    <tr key={customer.customerId}>
                      <td><strong>{customer.customerName}</strong></td>
                      <td>{customer.customerMobile || "-"}</td>
                      <td>₹{customer.totalBill.toLocaleString("en-IN")}</td>
                      <td>₹{customer.totalReceived.toLocaleString("en-IN")}</td>
                      <td>
                        <strong className="pending-amount">
                          ₹{customer.totalPending.toLocaleString("en-IN")}
                        </strong>
                      </td>
                      <td>{customer.pendingWorks}</td>
                      <td>
                        <span className={`pending-status ${customer.totalReceived > 0 ? "partial" : "unpaid"}`}>
                          {customer.totalReceived > 0 ? "Partial" : "Pending"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pending-mobile-cards">
              {filteredPendingData.map((customer) => (
                <div className="pending-mobile-card" key={customer.customerId}>
                  <div className="pending-card-heading">
                    <div>
                      <h4>{customer.customerName}</h4>
                      <p>{customer.customerVillage || "Village not available"}</p>
                    </div>

                    <span className={`pending-status ${customer.totalReceived > 0 ? "partial" : "unpaid"}`}>
                      {customer.totalReceived > 0 ? "Partial" : "Pending"}
                    </span>
                  </div>

                  <p className="pending-card-mobile">
                    Mobile: {customer.customerMobile || "-"}
                  </p>

                  <div className="pending-card-details">
                    <div>
                      <span>Total Bill</span>
                      <strong>₹{customer.totalBill.toLocaleString("en-IN")}</strong>
                    </div>

                    <div>
                      <span>Received</span>
                      <strong>₹{customer.totalReceived.toLocaleString("en-IN")}</strong>
                    </div>

                    <div>
                      <span>Pending Amount</span>
                      <strong className="pending-amount">
                        ₹{customer.totalPending.toLocaleString("en-IN")}
                      </strong>
                    </div>

                    <div>
                      <span>Pending Works</span>
                      <strong>{customer.pendingWorks}</strong>
                    </div>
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

export default Pending;
