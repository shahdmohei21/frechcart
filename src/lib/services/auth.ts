import request from "./apiClient";
import { AuthResponse, RegisterPayload } from "@/types/auth";

export const login = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  const data = await request<AuthResponse>("/auth/signin", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  if (data.token) {
    localStorage.setItem("userToken", data.token);
  }

  if (data.user) {
    const { name, email, phone } = data.user;
    localStorage.setItem("userData", JSON.stringify({ name, email, phone }));
  }

  return data;
};

export const register = (userData: RegisterPayload): Promise<AuthResponse> =>
  request<AuthResponse>("/auth/signup", {
    method: "POST",
    body: JSON.stringify(userData),
  });

export const forgotPassword = (email: string): Promise<AuthResponse> =>
  request<AuthResponse>("/auth/forgotPasswords", {
    method: "POST",
    body: JSON.stringify({ email }),
  });

export const verifyResetCode = (resetCode: string): Promise<AuthResponse> =>
  request<AuthResponse>("/auth/verifyResetCode", {
    method: "POST",
    body: JSON.stringify({ resetCode }),
  });

export const resetPassword = (
  email: string,
  newPassword: string
): Promise<AuthResponse> =>
  request<AuthResponse>("/auth/resetPassword", {
    method: "PUT",
    body: JSON.stringify({ email, newPassword }),
  });

export const logout = (): void => {
  localStorage.removeItem("userToken");
  localStorage.removeItem("userData");
};

export const isAuthenticated = (): boolean => {
  const token = localStorage.getItem("userToken");
  return !!token;
};
