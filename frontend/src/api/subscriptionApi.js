import axios from "axios";

const API_URL = "http://localhost:3000/api/subscriptions/getSubscriptions";

export const getSubscriptions = async () => {
  const response = await axios.get(API_URL, {
    withCredentials: true,
  });

  return response.data;
};