import apiClient from "@/lib/apiClient";
import type {
  LoginPayload,
  RegistrationPayload,
  ResendOtpPayload,
  VerifyAccountPayload,
} from "@/types";
import type { ApiResponse } from "@/types/api.type";
import type { MeResponseData } from "@/types";

export function userLogin(payload: LoginPayload) {
  return apiClient("/auth/login", { method: "POST", body: payload });
}

export function verifyAccount(payload: VerifyAccountPayload) {
  return apiClient("/auth/verify-email", { method: "POST", body: payload });
}

export function userResendOtp(payload: ResendOtpPayload) {
  return apiClient("/auth/resend-otp", { method: "POST", body: payload });
}

export function userRegistration(payload: RegistrationPayload) {
  return apiClient("/auth/register", { method: "POST", body: payload });
}

export function userLogout() {
  return apiClient("/auth/logout", { method: "POST" });
}

export function getMe() {
  return apiClient<ApiResponse<MeResponseData>>("/auth/me");
}

export function googleOAuth(payload: { idToken: string }) {
  return apiClient("/auth/google", { method: "POST", body: payload });
}
