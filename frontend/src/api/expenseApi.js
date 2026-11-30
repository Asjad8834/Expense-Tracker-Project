import axios from "axios";

const API_URL = "http://localhost:3000/api/expenses/getExpense"

export const getExpenses = async () => {
  const response = await axios.get(API_URL, { withCredentials: true })

  return response.data;

}