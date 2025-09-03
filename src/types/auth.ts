export type BusinessNumberVerificationRequest = {
  businessNumber: string;
};

export type BusinessNumberVerificationResponse = {
  company: string;
  owner: string;
  businessNumberVerifyToken: string;
};

export type BusinessInfoFormData = {
  companyName: string;
  representativeName: string;
  birthDate: string;
  phone: string;
  email: string;
};

export type BusinessNumberVerificationError = {
  errorCode: string;
  errorMessage: string;
};

export type RegisterRequest = {
  businessNumber: string;
  userName: string;
  password: string;
  companyName: string;
  phone: string;
  email: string;
  partnerId: string;
  birthDate: string;
  isMarketingConsent: boolean;
  businessNumberVerifyToken: string;
};

export type RegisterResponse = {
  success: boolean;
  message: string;
};

export type RegisterError = {
  errorCode: string;
  errorMessage: string;
};

export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresIn: number; // Unix timestamp (초 단위)
  refreshTokenExpiresIn: number; // Unix timestamp (초 단위)
};

export type UserInfo = {
  businessNumber: string;
  companyName: string;
};
