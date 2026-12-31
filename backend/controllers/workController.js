
const Customer = require("../models/Customer");
const Tractor = require("../models/Tractor");
const Work = require("../models/Work");

// ADD WORK
exports.addWork = async (req, res) => {
  try {
    const {
      customerId,
      tractorId,
      driverId,
      workDate,
      workType,
      quantity,
      rate,
      description
    } = req.body;

    // Required fields validation
    if (
      !customerId ||
      !tractorId ||
      !workDate ||
      !workType ||
      quantity == null ||
      rate == null
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields."
      });
    }

    // Work type validation
    if (!["Hourly", "Per Acre"].includes(workType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid work type."
      });
    }

    // Quantity and rate validation
    if (
      !Number.isFinite(Number(quantity)) ||
      !Number.isFinite(Number(rate)) ||
      Number(quantity) <= 0 ||
      Number(rate) < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid quantity or rate."
      });
    }

    // Verify customer belongs to logged-in owner
    const customer = await Customer.findOne({
      _id: customerId,
      ownerId: req.user.id
    });

    // Verify tractor belongs to logged-in owner
    const tractor = await Tractor.findOne({
      _id: tractorId,
      ownerId: req.user.id
    });

    if (!customer || !tractor) {
      return res.status(404).json({
        success: false,
        message: "Customer or Tractor not found."
      });
    }

    // Calculate total amount
    const totalAmount = Number(quantity) * Number(rate);

    // Save work
    const work = await Work.create({
      ownerId: req.user.id,
      customerId,
      tractorId,
      driverId: driverId || null,
      workDate,
      workType,
      quantity: Number(quantity),
      rate: Number(rate),
      totalAmount,
      description
    });

    res.status(201).json({
      success: true,
      message: "Work Added Successfully!",
      work
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET ALL WORK
exports.getAllWorks = async (req, res) => {
  try {
    const works = await Work.find({
      ownerId: req.user.id
    })
      .populate("customerId", "customerName mobileNumber")
      .populate("tractorId", "tractorName")
      .sort({ workDate: -1 });

    res.status(200).json({
      success: true,
      count: works.length,
      works
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET WORK HISTORY BY CUSTOMER
exports.getWorksByCustomer = async (req, res) => {
  try {
    const { customerId } = req.params;

    // Verify customer belongs to logged-in owner
    const customer = await Customer.findOne({
      _id: customerId,
      ownerId: req.user.id
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found."
      });
    }

    // Fetch only selected customer's work
    const works = await Work.find({
      ownerId: req.user.id,
      customerId: customerId
    })
      .populate("customerId", "customerName mobileNumber")
      .populate("tractorId", "tractorName")
      .sort({ workDate: -1 });

    res.status(200).json({
      success: true,
      count: works.length,
      works
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
