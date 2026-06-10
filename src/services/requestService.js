import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const API_URL = `${API_BASE_URL}/requests`;


// CREATE REQUEST
const createRequest = async (
  requestData
) => {

  const response = await axios.post(
    API_URL,
    requestData
  );

  return response.data;
};


// GET ALL REQUESTS
const getRequests = async () => {

  const response = await axios.get(
    API_URL
  );

  return response.data;
};


// DELETE REQUEST
const deleteRequest = async (
  id,
  token
) => {

  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.delete(
    `${API_URL}/${id}`,
    config
  );

  return response.data;
};


const RequestService = {
  createRequest,
  getRequests,
  deleteRequest,
};

export default RequestService;