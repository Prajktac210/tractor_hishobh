
const API_URL = "http://localhost:5000/api";

// OWNER REGISTER
export const registerOwner = async (userData) => {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(userData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }

  return data;
};

// OWNER LOGIN
export const loginOwner = async (loginData) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(loginData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
};

// GET OWNER TRACTORS
export const getAllTractors = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/tractors`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to fetch tractors");
  }

  return data;
};

// ADD NEW TRACTOR
export const addTractor = async (tractorData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/tractors/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(tractorData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to add tractor");
  }

  return data;
};
// UPDATE TRACTOR
export const updateTractor = async (id, tractorData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/tractors/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(tractorData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to update tractor");
  }

  return data;
};

// DELETE TRACTOR
export const deleteTractor = async (id) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/tractors/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to delete tractor");
  }

  return data;
};
// ADD CUSTOMER
export const addCustomer = async (customerData) => {
  const response = await fetch(`${API_URL}/customers/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`
    },
    body: JSON.stringify(customerData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to add customer");
  }

  return data;
};

// GET ALL CUSTOMERS
export const getAllCustomers = async () => {
  const response = await fetch(`${API_URL}/customers`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch customers");
  }

  return data;
};
// UPDATE CUSTOMER
export const updateCustomer = async (id, customerData) => {
  const response = await fetch(`${API_URL}/customers/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`
    },
    body: JSON.stringify(customerData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update customer");
  }

  return data;
};

// DELETE CUSTOMER
export const deleteCustomer = async (id) => {
  const response = await fetch(`${API_URL}/customers/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete customer");
  }

  return data;
};
// ADD WORK
export const addWork = async (workData) => {
  const response = await fetch(`${API_URL}/works/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`
    },
    body: JSON.stringify(workData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to add work");
  }

  return data;
};

// GET ALL WORKS
export const getAllWorks = async () => {
  const response = await fetch(`${API_URL}/works`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch works");
  }

  return data;
};
// GET CUSTOMER-WISE WORK HISTORY
export const getCustomerWorks = async (customerId) => {
  const response = await fetch(
    `${API_URL}/works/customer/${customerId}`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch customer history");
  }

  return data;
};

// ADD PAYMENT
export const addPayment = async (paymentData) => {
  const response = await fetch(`${API_URL}/payments/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`
    },
    body: JSON.stringify(paymentData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to add payment");
  }

  return data;
};

// GET ALL PAYMENTS
export const getAllPayments = async () => {
  const response = await fetch(`${API_URL}/payments`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch payments");
  }

  return data;
};

// GET CUSTOMER PAYMENT HISTORY
export const getCustomerPayments = async (customerId) => {
  const response = await fetch(
    `${API_URL}/payments/customer/${customerId}`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch customer payments");
  }

  return data;
};

// ADD EXPENSE
export const addExpense = async (expenseData) => {
  const response = await fetch(`${API_URL}/expenses/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`
    },
    body: JSON.stringify(expenseData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to add expense");
  }

  return data;
};

// GET ALL EXPENSES
export const getAllExpenses = async () => {
  const response = await fetch(`${API_URL}/expenses`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch expenses");
  }

  return data;
};

// UPDATE EXPENSE
export const updateExpense = async (id, expenseData) => {
  const response = await fetch(`${API_URL}/expenses/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`
    },
    body: JSON.stringify(expenseData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update expense");
  }

  return data;
};

// DELETE EXPENSE
export const deleteExpense = async (id) => {
  const response = await fetch(`${API_URL}/expenses/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete expense");
  }

  return data;
};
