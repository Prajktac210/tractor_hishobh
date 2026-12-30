const Customer = require("../models/Customer");

// ADD CUSTOMER
exports.addCustomer = async (req, res) => {
  try {
    const { customerName, mobileNumber, village, address, status } = req.body;

    if (!customerName || !mobileNumber) {
      return res.status(400).json({
        success: false,
        message: "Customer name and mobile number are required"
      });
    }

    const customer = await Customer.create({
      ownerId: req.user.id,
      customerName,
      mobileNumber,
      village,
      address,
      status
    });

    res.status(201).json({
      success: true,
      message: "Customer Added Successfully!",
      customer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET ALL CUSTOMERS
exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.find({
      ownerId: req.user.id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      customers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// UPDATE CUSTOMER
exports.updateCustomer = async (req, res) => {
  try {
    const { customerName, mobileNumber, village, address, status } = req.body;

    if (!customerName || !mobileNumber) {
      return res.status(400).json({
        success: false,
        message: "Customer name and mobile number are required"
      });
    }

    const customer = await Customer.findOneAndUpdate(
      {
        _id: req.params.id,
        ownerId: req.user.id
      },
      {
        customerName,
        mobileNumber,
        village,
        address,
        status
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Customer Updated Successfully!",
      customer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// DELETE CUSTOMER
exports.deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findOneAndDelete({
      _id: req.params.id,
      ownerId: req.user.id
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Customer Deleted Successfully!"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};