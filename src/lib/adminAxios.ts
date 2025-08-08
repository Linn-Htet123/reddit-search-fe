import axios from "axios";

const adminAxiosApi = axios.create({
   baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api",
   headers: {
      "Content-Type": "application/json",
   },
   timeout:60000,
   withCredentials: true, // optional, for cookies/session
});
export default adminAxiosApi;