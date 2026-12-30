
const mongoose = require("mongoose");
const Tractor = require("../models/Tractor");

// Add Tractor
exports.addTractor = async (req, res) => {
  try {
    const {
      tractorName,
      brand,
      model,
      registrationNumber,
      horsepower,
      purchaseDate,
      status
    } = req.body;

    if (!tractorName || !brand || !model || !registrationNumber) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    const tractor = await Tractor.create({
      ownerId: req.user.id,
      tractorName,
      brand,
      model,
      registrationNumber,
      horsepower,
      purchaseDate,
      status
    });

    return res.status(201).json({
      success: true,
      message: "Tractor Added Successfully!",
      data: tractor
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Registration number already exists"
      });
    }

    return res.status(400).json({
      success: false,
      message: "Unable to add tractor"
    });
  }
};

// Get All Tractors of Logged-in Owner
exports.getAllTractors = async (req, res) => {
  try {
    const tractors = await Tractor.find({
      ownerId: req.user.id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: tractors
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch tractors"
    });
  }
};

// Update Tractor
exports.updateTractor = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Tractor ID"
      });
    }

    const allowedFields = [
      "tractorName",
      "brand",
      "model",
      "registrationNumber",
      "horsepower",
      "purchaseDate",
      "status"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided"
      });
    }

    const tractor = await Tractor.findOneAndUpdate(
      {
        _id: id,
        ownerId: req.user.id
      },
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!tractor) {
      return res.status(404).json({
        success: false,
        message: "Tractor Not Found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Tractor Updated Successfully!",
      data: tractor
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Unable to update tractor"
    });
  }
};

// Delete Tractor
exports.deleteTractor = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Tractor ID"
      });
    }

    const tractor = await Tractor.findOneAndDelete({
      _id: id,
      ownerId: req.user.id
    });

    if (!tractor) {
      return res.status(404).json({
        success: false,
        message: "Tractor Not Found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Tractor Deleted Successfully!"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to delete tractor"
    });
  }
};
