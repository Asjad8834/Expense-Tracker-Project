import axios from "axios";

const API_URL = "http://localhost:3000/api/auth";

export const logoutUser = async () => {
  const response = await axios.post(
    `${API_URL}/logout`,
    {},
    {
      withCredentials: true,
    }
  );

  return response.data;
};

export const getCurrentUser = async () => {
  const response = await axios.get(
    `${API_URL}/me`,
    {
      withCredentials: true,
    }
  );

  return response.data;
};