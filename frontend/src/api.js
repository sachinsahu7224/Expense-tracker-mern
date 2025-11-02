import axios from "axios";

// Base URL of backend
const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Attach token automatically if user is logged in
API.interceptors.request.use((req) => {
  const user = localStorage.getItem("user");
  if (user) {
    const token = JSON.parse(user).token;
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
