// src/hooks/useAuth.ts
import { useMutation, useQuery } from "@tanstack/react-query";
import { AuthAPI } from "@/api/auth.api";

export const useLogin = () => {
  return useMutation({
    mutationFn: AuthAPI.login,
  });
};

export const useSignup = () => {
  return useMutation({
    mutationFn: AuthAPI.register,
  });
};

export const useProfile = () => {
  return useQuery({
    queryKey: ["profile"],
    queryFn: AuthAPI.getProfile,
    retry: false,
  });
};

export const useLogout = () => {
  return useMutation({
    mutationFn: AuthAPI.logout,
  });
};

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: AuthAPI.forgotPassword,
  });
};
