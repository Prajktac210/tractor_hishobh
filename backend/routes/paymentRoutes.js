
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  addPayment,
  getAllPayments,
  getCustomerPayments
} = require("../controllers/paymentController");

router.use(authMiddleware);

router.post("/add", addPayment);
router.get("/customer/:customerId", getCustomerPayments);
router.get("/", getAllPayments);

module.exports = router;
