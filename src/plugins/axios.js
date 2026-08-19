import axios from "axios";

axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  // Login/Auth requestiga eski token yubormaymiz
  if (config.url?.includes("/api/users/auth")) {
    return config;
  }

  // Token mavjud bo'lsa Authorization yuboramiz
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default axios;