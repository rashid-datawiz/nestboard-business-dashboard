import axios from "axios";
const API = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`
});
const api = axios.create({ baseURL: `${API}/api` });
api.interceptors.request.use((c) => {
  const t = localStorage.getItem("token");
  if (t) c.headers.Authorization = `Bearer ${t}`;
  return c;
});
export default api;