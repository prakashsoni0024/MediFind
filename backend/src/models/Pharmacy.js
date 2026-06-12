const mongoose = require("mongoose");

const pharmacySchema = new mongoose.Schema(
  {
    pharmacyName: {
      type: String,
      required: true,
    },

    ownerName: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Pharmacy", pharmacySchema);