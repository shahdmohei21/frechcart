import request from "./apiClient";

// Types for API responses (you can extend these if needed)
interface ForgotPasswordResponse {
  status: string;
  message: string;
}

interface VerifyResetCodeResponse {
  status: string;
  message: string;
}

interface ResetPasswordResponse {
  token: string;
  user: {
    _id: string;
    name: string;
    email: string;
    role: string;
  };
}

// Send reset code to email
export const forgotPassword = (
  email: string
): Promise<ForgotPasswordResponse> => {
  return request<ForgotPasswordResponse>("/api/v1/auth/forgotPasswords", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
};

// Verify reset code
export const verifyResetCode = (
  resetCode: string
): Promise<VerifyResetCodeResponse> => {
  return request<VerifyResetCodeResponse>("/api/v1/auth/verifyResetCode", {
    method: "POST",
    body: JSON.stringify({ resetCode }),
  });
};

// Reset password
export const resetPassword = (
  email: string,
  newPassword: string
): Promise<ResetPasswordResponse> => {
  return request<ResetPasswordResponse>("/api/v1/auth/resetPassword", {
    method: "PUT",
    body: JSON.stringify({ email, newPassword }),
  });
};
