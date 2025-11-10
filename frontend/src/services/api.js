import axios from "axios";

export const authTokenStore = {
  get() {
    return localStorage.getItem("auth_token");
  },
  set(token) {
    if (token) localStorage.setItem("auth_token", token);
    else localStorage.removeItem("auth_token");
  },
  clear() {
    localStorage.removeItem("auth_token");
  },
};

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

client.interceptors.request.use(
  (config) => {
    const token = authTokenStore.get();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    console.log("API Request:", config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    console.error("Request error:", error);
    return Promise.reject(error);
  }
);

client.interceptors.response.use(
  (response) => {
    console.log("API Response:", response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error("Response error:", error.response?.status, error.message);

    if (error.response?.status === 401) {
      console.warn("Unauthorized - clearing auth token");
      authTokenStore.clear();
    } else if (error.response?.status === 500) {
      console.error("Server error");
    }

    return Promise.reject(error);
  }
);

export const api = {
  healthCheck: async () => {
    const response = await client.get("/health");
    return response.data;
  },
  login: async (email, password) => {
    const res = await client.post("/auth/login", { email, password });
    return res.data;
  },
  me: async () => {
    const res = await client.get("/me");
    return res.data;
  },
  createOrder: async (payload) => {
    const res = await client.post("/orders", payload);
    return res.data;
  },
  getOrder: async (id) => {
    const res = await client.get(`/orders/${id}`);
    return res.data;
  },
  updateOrder: async (id, payload) => {
    const res = await client.put(`/orders/${id}`, payload);
    return res.data;
  },
  getOrders: async () => {
    const res = await client.get("/orders");
    return res.data;
  },
};

export default api;
