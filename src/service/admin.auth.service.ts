import { request } from "./api";
import { API_URL } from "../env";
import { apiMethod } from "@/constants";

const enum url {
  root = `${API_URL}/auth`,
  register = `${url.root}/register`,
  login = `${url.root}/login`,
  resendOtp = `${url.root}/resend-signup-otp`,
  verifyEmail = `${url.root}/verify/email`,
  initiatePasswordReset = `${url.root}/password-reset/initiate`,
  verifyPasswordReset = `${url.root}/password-reset/verify`,
  finalizePasswordReset = `${url.root}/password-reset/finalize`,
}

interface RegisterRequestBody {
  email: string;
  password: string;
  inviteToken?: string;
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

export const verifyEmail = (data: {otp: string}) => {
  return request(url.verifyEmail, data, apiMethod.POST);
};

export const initiatePasswordReset = (email: string) => {
  return request(url.initiatePasswordReset, {email}, apiMethod.POST);
};

export const verifyPasswordReset = (data: VerifyPasswordProps) => {
  return request(url.verifyPasswordReset, data, apiMethod.POST);
};

export const finalizePasswordReset = (data: FinalizePasswordProps) => {
  return request(url.finalizePasswordReset, data, apiMethod.POST);
};
