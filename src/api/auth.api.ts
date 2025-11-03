import api from "./axiosInstance";

export const AuthAPI = {
  login: (data: { email: string; password: string }) =>
    api.post("/auth/signin", data),
  register: (data: {
    email: string;
    password: string;
    confirmPassword: string;
    name: string;
  }) =>
    api.post("/auth/signup", {
      email: data.email,
      password: data.password,
      confirmPassword: data.confirmPassword,
      name: data.name,
    }),
  getProfile: async () => {
    const result = await api.get("/auth/me");
    return result.data;
  },
  logout: async () => api.post("/auth/logout"),
  forgotPassword: (data: { email: string }) =>
    api.post("/auth/forgot-password", { email: data.email }),
};
