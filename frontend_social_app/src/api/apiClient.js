import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://dimple-fastapi-social-app-f46d126c4179.herokuapp.com",
  headers: {
    "Content-Type": "application/json",
  },
});

export default apiClient;
