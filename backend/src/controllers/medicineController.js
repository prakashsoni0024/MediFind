const Medicine = require("../models/Medicine");

const createMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.create(req.body);

    res.status(201).json({
      success: true,
      medicine,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const searchMedicine = async (req, res) => {
  try {
    const { name } = req.query;

    const medicine = await Medicine.findOne({
      name: { $regex: name, $options: "i" },
    }).populate("pharmacy");

    if (!medicine) {
      return res.status(404).json({
        success: false,
        message: "Medicine not found",
      });
    }

    if (medicine.stock > 0) {
      return res.json({
        success: true,
        available: true,
        medicine,
      });
    }

    const alternatives = await Medicine.find({
      composition: medicine.composition,
      stock: { $gt: 0 },
      _id: { $ne: medicine._id },
    }).populate("pharmacy")
    .limit(5);

    res.json({
      success: true,
      available: false,
      alternatives,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateStock = async (req, res) => {
  try {
    const { stock } = req.body;

    const medicine = await Medicine.findByIdAndUpdate(
      req.params.id,
      {
        stock,
      },
      {
        new: true,
      }
    );

    if (!medicine) {
      return res.status(404).json({
        success: false,
        message: "Medicine not found",
      });
    }

    res.status(200).json({
      success: true,
      medicine,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.find().populate("pharmacy");
    res.status(200).json({
        success: true,
        medicines,
    });
  }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
  createMedicine,
  searchMedicine,
  updateStock,
  getMedicines
};

