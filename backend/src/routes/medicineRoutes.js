const express = require("express");
const router = express.Router();

const { createMedicine, searchMedicine, updateStock, getMedicines} = require("../controllers/medicineController");

router.post("/", createMedicine);

router.get("/search", searchMedicine);

router.patch("/:id", updateStock);

router.get("/", getMedicines);

module.exports = router;
