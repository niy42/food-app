import { request } from "./api";
import { apiMethod } from "@/constants";

const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/auth` || "";

const url = {
  register: `${apiUrl}/register`,
  login: `${apiUrl}/login`,
  resendOtp: `${apiUrl}/resend-signup-otp`,
  verifyEmail: `${apiUrl}/verify/email`,
  initiatePasswordReset: `${apiUrl}/password-reset/initiate`,
  verifyPasswordReset: `${apiUrl}/password-reset/verify`,
  finalizePasswordReset: `${apiUrl}/password-reset/finalize`,
  socialAuth: `${apiUrl}/social`,
};

interface RegisterRequestBody {
  email: string;
  password: string;
  inviteToken?: string;
  isVendor?: boolean;
}

interface VerifyPasswordProps {
  email: string;
  otp: string;
}

interface FinalizePasswordProps {
  email: string;
  otp: string;
  password: string;
  confirmPassword: string;
}

export const register = (data: RegisterRequestBody) => {
  return request(url.register, data, apiMethod.POST);
};

export const login = (data: RegisterRequestBody) => {
  return request(url.login, data, apiMethod.POST);
};

export const resendOtp = (token?: string) => {
  return request(url.resendOtp, token, apiMethod.POST);
};

export const verifyEmail = (data: { otp: string }) => {
  return request(url.verifyEmail, data, apiMethod.POST);
};

export const initiatePasswordReset = (email: string) => {
  return request(url.initiatePasswordReset, { email }, apiMethod.POST);
};

export const verifyPasswordReset = (data: VerifyPasswordProps) => {
  return request(url.verifyPasswordReset, data, apiMethod.POST);
};

export const finalizePasswordReset = (data: FinalizePasswordProps) => {
  return request(url.finalizePasswordReset, data, apiMethod.POST);
};
export const socialLogin = (data: {
  idToken: string;
  type: "google" | "apple";
  inviteToken?: "";
  isVendor?: boolean;
}) => {
  return request(url.socialAuth, data, apiMethod.POST);
};
