import axios from 'axios';

// This automatically connects to port 8800 when you are running locally
const BASE_URL = import.meta.env.MODE === "development" ? "http://localhost:8800/api" : "/api";

const api = axios.create({
  baseURL: BASE_URL,
});

export default api;