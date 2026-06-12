import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Search Medicine
export const searchMedicine = async (name) => {
  const response = await axios.get(
    `${API_URL}/api/medicines/search?name=${name}`
  );

  return response.data;
};

// Create Medicine
export const createMedicine = async (medicineData) => {
  const response = await axios.post(
    `${API_URL}/api/medicines`,
    medicineData
  );

  return response.data;
};

// Update Stock
export const updateStock = async (
  medicineId,
  stock
) => {
  const response = await axios.patch(
    `${API_URL}/api/medicines/${medicineId}`,
    {
      stock,
    }
  );

  return response.data;
};

export const getMedicines = async () => {
  const response = await axios.get(
    `${API_URL}/api/medicines`
  );

  return response.data;
};