import { request } from "./api";
import { apiMethod } from "@/constants";
const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";

const user = `${apiUrl}/user`;
const business = `${apiUrl}/business`;
const pantry = `${user}/pantry`;
const url = {
  businessProfile: `${business}/profile`,
  storeCreditBalance: `${apiUrl}/meal-credit/balance`,
  userProfile: `${user}/profile`,
  uploadPhoto: `${apiUrl}/upload-photo`,
  deletePhoto: `${apiUrl}/remove-photo`,
  changePassword: `${user}/change-password`,
  schedulePantry: `${pantry}/schedule`,
  ServerSentEventUrl: `${user}/subscribe-events`,
  storeCreditHistory: `${apiUrl}/meal-credit/history`,
  storeCreditRequest: `${apiUrl}/meal-credit/request`,
  getNotification: `${user}/notifications`
};

export interface CreateBusinessProps {
  first_name?: string;
  last_name?: string;
  business_name?: string;
  phone_no?: string;
  logo_url?: string;
  address?: string;
}

export interface UpdateUserProps {
  first_name?: string;
  last_name?: string;
  phone_no?: string;
  photo_url?: string;
  address?: string;
}

export interface ChangePasswordProps {
  oldPassword?: string;
  newPassword?: string;
  confirmNewPassword?: string;
}

export interface GetUserPantry {
  category?: string;
  favorites?: string;
}

export interface AddUserPantry {
  preferred_budget?: string;
  pantryItemIds: number[];
}

export interface MealSchedulePantry {
  id: number;
  schedules: { delivery_frequency: string[]; delivery_window: string[] }[];
}

export interface MealScheduleUserPantry {
  userPantry: MealSchedulePantry[];
}

export const createBusinessProfile = (data: CreateBusinessProps) => {
  return request(url.businessProfile, data, apiMethod.POST);
};

export const getUserProfile = () => {
  return request(user, {}, apiMethod.GET);
};

export const getUserPantry = (data?: GetUserPantry) => {
  return request(pantry, { ...data }, apiMethod.GET);
};

export const uploadPhoto = (data: FormData) => {
  return request(url.uploadPhoto, data, apiMethod.PUT, { isFormData: true });
};

export const removePhoto = (data: { target: string }) => {
  return request(url.deletePhoto, data, apiMethod.DELETE);
};

export const updateUserProfile = (data: UpdateUserProps) => {
  return request(url.userProfile, data, apiMethod.PATCH);
};

export const updateBusinessProfile = (data: CreateBusinessProps) => {
  return request(url.businessProfile, data, apiMethod.PATCH);
};

export const changePassword = (data: ChangePasswordProps) => {
  return request(url.changePassword, data, apiMethod.POST);
};

export const addToUserPantry = (data: AddUserPantry) => {
  return request(pantry, data, apiMethod.POST);
};

export const removeFromUserPantry = (data: AddUserPantry) => {
  return request(pantry, data, apiMethod.DELETE);
};

export const scheduleUserPantry = (data: MealScheduleUserPantry) => {
  return request(url.schedulePantry, data, apiMethod.POST);
};
export const getStoreCreditBalance = () => {
  return request(url.storeCreditBalance, {}, apiMethod.GET);
};

// export const

export const openAssetsEvent = (email: string) => {
  const encodedEmail = btoa(email);

  const events = new EventSource(
    `${url.ServerSentEventUrl}?email=${encodedEmail}`
  );
  return events;
};

export const getStoreCreditHistory = () => {
  return request(url.storeCreditHistory, {}, apiMethod.GET);
};
export const requestStoreCredit = (data: {
  senderEmail: string;
  amount: number;
  reason: string;
}) => {
  return request(url.storeCreditRequest, data, apiMethod.POST);
};
export const getNotification = () => {
  return request(url.getNotification, {}, apiMethod.GET);
};

export const fetchGooglePlacesService = async (data: { input: string; includedRegionCodes?: string[] }) => {
  const response = await fetch("https://places.googleapis.com/v1/places:autocomplete", {
    method: "POST",
    headers: {
      "X-Goog-Api-Key": process.env.NEXT_PUBLIC_GOOGLE_API_KEY ?? "",
      Authorization: "",
      "Content-Type": "application/json",
    } as Record<string, string>,
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    // Throw an error so caller can handle it
    throw new Error(`Google Places API error: ${response.status} ${response.statusText}`);
  }

  const result = await response.json();
  return result; // 👈 parsed JSON
};

