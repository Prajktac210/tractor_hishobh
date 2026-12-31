
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  addWork,
  getAllWorks,
  getWorksByCustomer
} = require("../controllers/workController");

router.use(authMiddleware);

router.post("/add", addWork);

// Customer-wise Work History
router.get("/customer/:customerId", getWorksByCustomer);

router.get("/", getAllWorks);

module.exports = router;
