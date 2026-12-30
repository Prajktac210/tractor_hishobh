
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  addWork,
  getAllWorks
} = require("../controllers/workController");

router.use(authMiddleware);

router.post("/add", addWork);
router.get("/", getAllWorks);

module.exports = router;
