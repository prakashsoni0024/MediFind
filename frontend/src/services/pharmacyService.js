import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const createPharmacy = async (
  pharmacyData
) => {
  const response = await axios.post(
    `${API_URL}/api/pharmacies`,
    pharmacyData
  );

  return response.data;
};

export const getPharmacies = async () => {
  const response = await axios.get(
    `${API_URL}/api/pharmacies`
  );

  return response.data;
};