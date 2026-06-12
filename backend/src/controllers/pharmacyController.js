const Pharmacy = require("../models/Pharmacy");

const createPharmacy = async (req, res) => {
  try {
    const pharmacy = await Pharmacy.create(req.body);

    res.status(201).json({
      success: true,
      pharmacy,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const getPharmacies = async (req, res) => {
  try {
    const pharmacies = await Pharmacy.find();

    res.json({
      success: true,
      pharmacies,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createPharmacy,
  getPharmacies,
};