
const Payment = require("../models/Payment");
const Work = require("../models/Work");
const Customer = require("../models/Customer");

// ADD PAYMENT
const addPayment = async (req, res) => {
  try {
    const {
      customerId,
      workId,
      paymentDate,
      amount,
      paymentMethod,
      note
    } = req.body;

    if (!customerId || !workId || !amount) {
      return res.status(400).json({
        success: false,
        message: "Customer, Work and Amount are required"
      });
    }

    const paymentAmount = Number(amount);

    if (!Number.isFinite(paymentAmount) || paymentAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Payment amount must be greater than zero"
      });
    }

    const customer = await Customer.findOne({
      _id: customerId,
      ownerId: req.user.id
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found"
      });
    }

    const work = await Work.findOne({
      _id: workId,
      customerId,
      ownerId: req.user.id
    });

    if (!work) {
      return res.status(404).json({
        success: false,
        message: "Work not found"
      });
    }

    // CHECK ALREADY RECEIVED PAYMENT
    const previousPayments = await Payment.find({
      workId,
      ownerId: req.user.id
    });

    const alreadyPaid = previousPayments.reduce(
      (total, payment) => total + payment.amount,
      0
    );

    const pendingAmount = Number(work.totalAmount) - alreadyPaid;

    if (pendingAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "This work is already fully paid"
      });
    }

    if (paymentAmount > pendingAmount) {
      return res.status(400).json({
        success: false,
        message: `Maximum pending amount is ₹${pendingAmount}`
      });
    }

    const payment = await Payment.create({
      ownerId: req.user.id,
      customerId,
      workId,
      paymentDate: paymentDate || new Date(),
      amount: paymentAmount,
      paymentMethod: paymentMethod || "Cash",
      note
    });

    // UPDATE WORK PAYMENT STATUS
    const totalPaid = alreadyPaid + paymentAmount;

    work.paymentStatus =
      totalPaid >= Number(work.totalAmount)
        ? "Paid"
        : "Partial";

    await work.save();

    return res.status(201).json({
      success: true,
      message: "Payment Added Successfully!",
      payment,
      totalPaid,
      pendingAmount: Number(work.totalAmount) - totalPaid,
      paymentStatus: work.paymentStatus
    });

  } catch (error) {
    console.error("Add Payment Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to add payment"
    });
  }
};


// GET ALL PAYMENTS
const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find({
      ownerId: req.user.id
    })
      .populate("customerId", "customerName mobileNumber")
      .populate("workId", "workDate workType quantity totalAmount paymentStatus")
      .sort({ paymentDate: -1 });

    return res.status(200).json({
      success: true,
      count: payments.length,
      payments
    });

  } catch (error) {
    console.error("Get Payments Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch payments"
    });
  }
};


// GET CUSTOMER PAYMENT HISTORY
const getCustomerPayments = async (req, res) => {
  try {
    const { customerId } = req.params;

    const customer = await Customer.findOne({
      _id: customerId,
      ownerId: req.user.id
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found"
      });
    }

    const payments = await Payment.find({
      ownerId: req.user.id,
      customerId
    })
      .populate("workId", "workDate workType quantity totalAmount paymentStatus")
      .sort({ paymentDate: -1 });

    return res.status(200).json({
      success: true,
      count: payments.length,
      payments
    });

  } catch (error) {
    console.error("Customer Payment History Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch customer payments"
    });
  }
};


module.exports = {
  addPayment,
  getAllPayments,
  getCustomerPayments
};
