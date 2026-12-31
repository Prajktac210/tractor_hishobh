
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCustomerWorks } from "../services/api";

function CustomerHistory() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [works, setWorks] = useState([]);
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);

        const data = await getCustomerWorks(id);

        setWorks(data.works || []);

        if (data.works && data.works.length > 0) {
          setCustomer(data.works[0].customerId);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [id]);

  const totalWorkAmount = works.reduce(
    (total, work) => total + Number(work.totalAmount || 0),
    0
  );

  const pendingWorks = works.filter(
    (work) => work.paymentStatus === "Pending"
  ).length;

  // FORMAT WORK QUANTITY
  const formatQuantity = (work) => {
    const quantity = Number(work.quantity || 0);

    if (work.workType === "Hourly") {
      // Fractional hour converted into minutes when under one hour
      if (quantity > 0 && quantity < 1) {
        const minutes = Math.round(quantity * 60);
        return `${minutes} Minutes`;
      }

      return `${quantity} Hours`;
    }

    if (work.workType === "Per Acre") {
      const acreNames = {
        "0.25": "पाव एकर",
        "0.5": "अर्धा एकर",
        "0.75": "पाऊण एकर",
        "1": "1 एकर",
        "1.5": "दीड एकर",
        "2": "2 एकर"
      };

      return acreNames[String(quantity)] || `${quantity} एकर`;
    }

    return quantity;
  };

  if (loading) {
    return (
      <div className="page-container">
        Loading customer history...
      </div>
    );
  }

  return (
    <div className="page-container">

      <div className="page-heading">
        <div>
          <h2>Customer Work History</h2>
          <p>View individual customer work records.</p>
        </div>

        <button
          className="cancel-btn"
          onClick={() => navigate("/customers")}
        >
          Back to Customers
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      {customer && (
        <div className="table-container">
          <h3>{customer.customerName}</h3>
          <p>Mobile: {customer.mobileNumber}</p>
        </div>
      )}

      <div className="stats-container">
        <div className="stat-card">
          <h3>Total Work</h3>
          <h2>{works.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Total Work Charges</h3>
          <h2>₹{totalWorkAmount.toLocaleString("en-IN")}</h2>
        </div>

        <div className="stat-card">
          <h3>Pending Works</h3>
          <h2>{pendingWorks}</h2>
        </div>
      </div>

      <div className="table-container">
        <h3>Work History</h3>

        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Tractor</th>
              <th>Work Type</th>
              <th>Quantity</th>
              <th>Rate</th>
              <th>Total Amount</th>
              <th>Payment Status</th>
            </tr>
          </thead>

          <tbody>
            {works.length === 0 ? (
              <tr>
                <td colSpan="7">
                  No work history found for this customer.
                </td>
              </tr>
            ) : (
              works.map((work) => (
                <tr key={work._id}>
                  <td>
                    {new Date(work.workDate).toLocaleDateString("en-IN")}
                  </td>

                  <td>
                    {work.tractorId?.tractorName || "-"}
                  </td>

                  <td>{work.workType}</td>

                  <td>{formatQuantity(work)}</td>

                  <td>
                    ₹{Number(work.rate).toLocaleString("en-IN")}
                  </td>

                  <td>
                    ₹{Number(work.totalAmount).toLocaleString("en-IN")}
                  </td>

                  <td>{work.paymentStatus}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default CustomerHistory;
