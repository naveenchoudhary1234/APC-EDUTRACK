import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8081/api",
});

// before sending the request check if the user has token or not
API.interceptors.request.use(
  (req) => {
    const token = localStorage.getItem("token");
    if (token) {
      req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
  },
  (error) => {

    return Promise.reject(error);
  }
);


API.interceptors.response.use(
  (res) => res,
  (error) => {
    console.error("API response error:", error);
    return Promise.reject(error);
  }
);

export default API;
