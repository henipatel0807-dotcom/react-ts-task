import axios from "axios";

const API = axios.create({
  baseURL: "https://crud-api-5f45.onrender.com",
});

export default API;