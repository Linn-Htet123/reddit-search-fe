import ENV from "@/config/constants";
import axios from "axios";

const adminAxiosApi = axios.create({
   baseURL: ENV.BASE_API_URL,
   headers: {
      "Content-Type": "application/json",
   },
   timeout:60000,
   withCredentials: true, // optional, for cookies/session
});
export default adminAxiosApi;