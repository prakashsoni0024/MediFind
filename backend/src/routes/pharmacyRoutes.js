const express = require("express");
const router = express.Router();

const { createPharmacy, getPharmacies } = require("../controllers/pharmacyController");

router.post("/", createPharmacy);
router.get("/", getPharmacies);

module.exports = router;
