/* eslint-disable @typescript-eslint/no-explicit-any */
export const setUserLogin = () => {
  sessionStorage.setItem("isLipLoggedIn", "true");
};

export const setUserLogOut = () => {
  sessionStorage.removeItem("isLipLoggedIn");
};

export const getUserLogin = () => {
  const isUserLoggedIn = sessionStorage.getItem("isLipLoggedIn") === "true";

  if (isUserLoggedIn) return isUserLoggedIn;
  else return null;
};

export function getToken() {
  const token = sessionStorage.getItem("lipToken");

  if (token) return token;
  else return null;
}

export function getUser() {
  const userStr = sessionStorage.getItem("vacInUser");
  if (userStr) return JSON.parse(userStr);
  else return null;
}

export const setToken = (token: string) => {
  sessionStorage.removeItem("lipToken");
  sessionStorage.setItem("lipToken", token);
};

export const setUserSession = (token: string, user: any) => {
  sessionStorage.removeItem("lipToken");
  sessionStorage.removeItem("vacInUser");
  sessionStorage.setItem("lipToken", token);
  sessionStorage.setItem("vacInUser", JSON.stringify(user));
};

export const setUser = (user: any) => {
  sessionStorage.removeItem("vacInUser");
  sessionStorage.setItem("vacInUser", JSON.stringify(user));
};

export const removeUserSession = () => {
  sessionStorage.removeItem("lipToken");
  sessionStorage.removeItem("vacInUser");
};

export const setDontShowIntro = (data: any) => {
  localStorage.setItem("dontShowVacIntro", data);
};

export const dontShowIntro = () => {
  const result = localStorage.getItem("dontShowVacIntro");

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
