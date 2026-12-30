const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  addCustomer,
  getAllCustomers,
  updateCustomer,
  deleteCustomer
} = require("../controllers/customerController");

router.use(authMiddleware);

router.post("/add", addCustomer);
router.get("/", getAllCustomers);
router.put("/:id", updateCustomer);
router.delete("/:id", deleteCustomer);

module.exports = router;