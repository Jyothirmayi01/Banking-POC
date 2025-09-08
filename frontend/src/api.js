import axios from "axios";
 
const API = axios.create({
  baseURL: "http://localhost:8880", // backend server
  headers: { 
    "Content-Type": "application/json" 
  },
});
 
export default API;