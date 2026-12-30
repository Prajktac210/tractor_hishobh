
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  addTractor,
  getAllTractors,
  updateTractor,
  deleteTractor
} = require("../controllers/tractorController");

// All routes require login
router.use(authMiddleware);

// Add Tractor
router.post("/add", addTractor);

// Get Owner's Tractors
router.get("/", getAllTractors);

// Update Tractor
router.put("/:id", updateTractor);

// Delete Tractor
router.delete("/:id", deleteTractor);

module.exports = router;
