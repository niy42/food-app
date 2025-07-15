/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
export const setUserLogin = () => {
  sessionStorage.setItem("isPFLoggedIn", "true");
};

export const setUserLogOut = () => {
  sessionStorage.removeItem("isPFLoggedIn");
};

export const getUserLogin = () => {
  const isUserLoggedIn = sessionStorage.getItem("isPFLoggedIn") === "true";

  if (isUserLoggedIn) return isUserLoggedIn;
  else return null;
};

export function getToken() {
  const token = sessionStorage.getItem("pfToken");

  if (token) return token;
  else return null;
}

export function getUser() {
  const userStr = sessionStorage.getItem("pfUser");
  if (userStr) return JSON.parse(userStr);
  else return null;
}

export const setToken = (token: string) => {
  sessionStorage.removeItem("pfToken");
  sessionStorage.setItem("pfToken", token);
};

export const setRole = (role: string) => {
  sessionStorage.removeItem("pfRole");
  sessionStorage.setItem("pfRole", role);
};

export function getRole() {
  const role = sessionStorage.getItem("pfRole");

  if (role) return role;
  else return null;
}

export const setTempPantry = (data: any) => {
  sessionStorage.removeItem("pfTempPantry");
  sessionStorage.setItem("pfTempPantry", JSON.stringify(data));
};

export const removeTempPantry = (data: any) => {
  sessionStorage.removeItem("pfTempPantry");
};

export function getTempPantry() {
  const pfTempPantry = JSON.parse(
    sessionStorage.getItem("pfTempPantry") || "[]"
  );

  if (pfTempPantry) return pfTempPantry;
  else return null;
}

export const setTempSub = (data: any) => {
  sessionStorage.removeItem("pfTempSub");
  sessionStorage.setItem("pfTempSub", data);
};

export const removeTempSub = () => {
  sessionStorage.removeItem("pfTempSub");
};

export function getTempSub() {
  const pfTempSub = sessionStorage.getItem("pfTempSub");

  if (pfTempSub) return pfTempSub;
  else return null;
}

export const setUserSession = (token: string, user: any) => {
  sessionStorage.removeItem("pfToken");
  sessionStorage.setItem("pfToken", token);
  sessionStorage.setItem("pfUser", JSON.stringify(user));
};

export const setUser = (user: any) => {
  sessionStorage.removeItem("pfUser");
  sessionStorage.setItem("pfUser", JSON.stringify(user));
};

export const removeUserSession = () => {
  sessionStorage.removeItem("pfToken");
  sessionStorage.removeItem("pfUser");
  sessionStorage.removeItem("pfTempPantry");
  sessionStorage.removeItem("pfTempSub");
  removeDashboardTab();
};

export const setDontShowIntro = (data: any) => {
  localStorage.setItem("dontShowPftro", data);
};

export const dontShowIntro = () => {
  const result = localStorage.getItem("dontShowPftro");

  if (result) return result;
  else return null;
};

export const convertToNewDateFormat = (dateString: any) => {
  const parts = dateString.split("-");
  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1; // Months are zero-based (0 to 11)
  const day = parseInt(parts[2], 10);

  return new Date(year, month, day);
};

export const convertBlobToBase64 = (blob: Blob) => {
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

export const splitHyphens = (str: string) => {
  return str.split("-").join(" ");
};

export const capitalizeFirstLetters = (str: string) => {
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export const truncateAddress = (address: string) => {
  if (address.length <= 10) {
    return address;
  }
  const firstPart = address.substring(0, 4);
  const lastPart = address.substring(address.length - 4);
  const middlePart = "...";
  return firstPart + middlePart + lastPart;
};

export const appendQueryParams = (
  url: string,
  params: Record<string, any>
): string => {
  const queryString = Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join("&");

  return queryString ? `${url}?${queryString}` : url;
};

export const containsCapitalOrNumber = (str: string) => {
  // Check if the string contains at least one capital letter or a number
  const regex = /[A-Z0-9]/;
  return regex.test(str);
};

export const getDateNDaysFromToday = (days: number): string => {
  const today = new Date();
  today.setDate(today.getDate() + days);

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const setDashboardTab = (data: string) => {
  sessionStorage.removeItem("pfDashboardTab");
  const encryptedString = btoa(data);
  sessionStorage.setItem("pfDashboardTab", encryptedString);
};

export const removeDashboardTab = () => {
  sessionStorage.removeItem("pfDashboardTab");
};

export function getDashboardTab() {
  const pfTempPantry = sessionStorage.getItem("pfDashboardTab") || "";

  if (pfTempPantry) return atob(pfTempPantry);
  else return null;
}

export const setSettingTab = (data: string) => {
  sessionStorage.removeItem("pfSettingTab");
  const encryptedString = btoa(data);
  sessionStorage.setItem("pfSettingTab", encryptedString);
};

export const removeSettingTab = (data: any) => {
  sessionStorage.removeItem("pfSettingTab");
};

export function getSettingTab() {
  const pfTempPantry = sessionStorage.getItem("pfSettingTab") || "";

  if (pfTempPantry) return atob(pfTempPantry);
  else return null;
}
