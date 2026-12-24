import axios from "axios";

const API = axios.create({

    baseURL: "https://orgos-backend-545t.onrender.com/api",

    headers: {

        "Content-Type": "application/json"
    }

});

// Add request interceptor to attach token to all requests
API.interceptors.request.use(
    (config) => {
        if (!config.headers) {
            config.headers = {};
        }
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default API;
