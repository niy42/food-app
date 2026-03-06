/* eslint-disable max-lines */
/* eslint-disable @typescript-eslint/no-explicit-any */
// import { AxisValueFormatterContext } from "@mui/x-charts/internals";

import dayjs from "dayjs";
import { formatAmount } from "./formatNumber";
import { DateProps, GetModalHeightParam } from "./interfaces";
// import { openAssetsEvent } from "@/service/user.profile.service";

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export const formatDate = (date?: Date | null, reverse?: boolean) => {
  if (!date) return "";
  try {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return reverse ? `${year}-${month}-${day}` : `${day}-${month}-${year}`;
  } catch (err) {
    console.info(err);

    return "";
  }
};

export const getRandomChar = (charset: string): string => {
  return charset.charAt(Math.floor(Math.random() * charset.length));
};

export const generatePassword = (length = 10): string => {
  if (length < 8) {
    throw new Error("Password length must be at least 8 characters.");
  }
  const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
  const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numberChars = "0123456789";
  const specialChars = "!@#$%^&*()_:+";

  const allChars = lowercaseChars + uppercaseChars + numberChars + specialChars;

  let password = "";

  // Ensure at least one character from each character set
  password += getRandomChar(lowercaseChars);
  password += getRandomChar(uppercaseChars);
  password += getRandomChar(numberChars);
  password += getRandomChar(specialChars);

  // Fill the rest of the password with random characters
  for (let i = 0; i < length - 4; i++) {
    password += allChars.charAt(Math.floor(Math.random() * allChars.length));
  }

  // Shuffle the password characters
  password = password
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("");

  return password;
};

export function formatDateWithString(dateString: string) {
  const date = new Date(dateString);

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const day = date.getUTCDate();
  const month = months[date.getUTCMonth()];
  const year = date.getUTCFullYear();

  const getOrdinalSuffix = (day: number) => {
    if (day > 3 && day < 21) return "th";
    switch (day % 10) {
      case 1:
        return "st";
      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  };

  return `${day}${getOrdinalSuffix(day)} ${month}, ${year}`;
}

export function convertToDate(dateString?: string): Date | undefined {
  if (!dateString || typeof dateString !== "string") return;
  try {
    const [day, month, year] = dateString.split("-").map(Number);

    if (!day || !month || !year || day > 31 || month > 12) {
      return undefined;
    }

    return new Date(year, month - 1, day);
  } catch (err) {
    console.info(err);
  }
}

export function formatCountdownText(seconds = 0, text = ""): string {
  if (seconds >= 60) {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;

    return ` ${min} minute${min !== 1 ? "s" : ""} and ${sec}sec${
      sec > 0 ? "s" : ""
    } ${text}`;
  } else {
    return `${seconds}sec${seconds !== 1 ? "s" : ""} ${text}`;
  }
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length > maxLength) {
    return `${text.substring(0, maxLength)}...`;
  } else {
    return text;
  }
}

export function getDaySuffix(day: number): string {
  if (day > 3 && day < 21) return "th"; // 11th, 12th, 13th, etc.
  switch (day % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

export function getDuration(startDate?: string, endDate?: string): string {
  // Convert string dates to dayjs objects
  const startDateObj = dayjs(startDate);
  const endDateObj = dayjs(endDate);

  // Calculate the difference in months
  const monthsDiff = endDateObj.diff(startDateObj, "month");

  return `${monthsDiff} months`;
}

export function statusColorGenerator(status: string = ""): string {
  const statusInUpperCase = status?.toUpperCase();

  // @TODO: Remove this color and use colors from the variable list
  switch (statusInUpperCase) {
    case "PAID":
      return "bg-[#B0F0B5] text-dark";
    case "PARTIAL":
      return "bg-[#C1CDF5] text-dark";
    case "UNPAID":
      return "bg-[#F0B0B0] text-dark";
    case "OVERDUE":
      return "bg-[#F0B0B0] text-[#011B60]";
    case "SENT":
      return "bg-[#b0ecf0] text-[#011B60]";
    case "DRAFT":
      return "bg-[#E6F1FB] text-[#011B60]";

    default:
      return "bg-white text-dark border border-dark";
  }
}

export function dateFormatter(date?: string | Date | null, format?: string) {
  if (date && new Date(date).getTime()) {
    const day = dayjs(date).date();
    const daySuffix = getDaySuffix(day);
    format = format || `DD[${daySuffix}] MMM, YYYY`;

    return dayjs(date).format(format);
  } else {
    return "N/A";
  }
}

export function compositeRoute(
  routeTemplate: string,
  params: Record<string, string | number | undefined> = {}
): string {
  return routeTemplate.replace(/:\w+/g, (match) => {
    const key = match.substring(1);

    return encodeURIComponent(String(params[key] || ""));
  });
}

export function capitalizeWord(text: string = ""): string {
  return text.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
}

export const capitalizeFirstLetter = (str: string | null = "") => {
  if (!str) return "";
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export const daysInMonth = (month?: number | null) => {
  return new Date(2024, month || 1, 0).getDate();
};

export async function getCopiedText(): Promise<string> {
  try {
    if (navigator.clipboard && navigator.clipboard.readText) {
      const text = await navigator.clipboard.readText();

      return text;
    } else {
      const input = document.createElement("input");
      document.body.appendChild(input);
      input.focus();
      document.execCommand("paste");
      const text = input.value;
      document.body.removeChild(input);

      return text;
    }
  } catch (error) {
    console.error(error);

    return "";
  }
}

export const buildQueryString = (
  data: Record<string, string | number | boolean | null | undefined>
): string => {
  const query = Object.keys(data).reduce(
    (result: Record<string, string>, key) => {
      const value = data[key];

      if (value || value === 0) result[key] = value.toString();

      return result;
    },
    {}
  );

  const queryObject = new URLSearchParams(query);

  return queryObject.toString();
};

export const isDateInRange = (arg: {
  date?: number | string | Date | null;
  startDate?: string | Date;
  endDate?: string | Date;
}): boolean => {
  const { date, startDate: rawStartDate, endDate: rawEndDate } = arg;
  const startDate =
    typeof rawStartDate === "string" ? new Date(rawStartDate) : rawStartDate;
  const endDate =
    typeof rawEndDate === "string" ? new Date(rawEndDate) : rawEndDate;

  if (!date) return true;

  const createDate = new Date(date);

  if (!startDate && endDate) return createDate <= endDate;

  if (!endDate && startDate) return createDate >= startDate;

  if (startDate && endDate) {
    const start = startDate;
    const end = endDate;

    return createDate >= start && createDate <= end;
  }

  return true;
};

export const formatDateWithTime = (givenDate?: string | Date | null) => {
  if (givenDate && new Date(givenDate).getTime()) {
    const date = new Date(givenDate);

    // Options for formatting the date part
    const optionsDate: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "long",
      day: "numeric",
    };

    // Format the date part
    const datePart = date.toLocaleDateString("en-US", optionsDate);

    // Get the day and suffix
    const day = date.getDate();
    const daySuffix = getDaySuffix(day);

    // Format the time part
    let hours = date.getUTCHours() + 2; // Convert to GMT +2
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? "pm" : "am";
    hours = hours % 12 || 12; // Convert to 12-hour format

    const timePart = `${hours}.${
      minutes < 10 ? `0${minutes}` : minutes
    } ${ampm} GMT +2`;

    return `${datePart.replace(
      day.toString(),
      day + daySuffix
    )}, at ${timePart}`;
  }

  return "";
};

export const formatTime = (givenDate?: string | Date | null) => {
  if (givenDate && new Date(givenDate).getTime()) {
    const date = new Date(givenDate);

    let hours = date.getUTCHours() + 2;
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? "pm" : "am";
    hours = hours % 12 || 12;

    return `${hours}.${minutes < 10 ? `0${minutes}` : minutes} ${ampm} GMT +2`;
  }

  return "";
};

export const shortenMfbText = (data = "", shouldTruncate = true) => {
  return shouldTruncate
    ? truncateText(data.replace(/MICROFINANCE BANK/gi, "MFB"), 15)
    : data.replace(/MICROFINANCE BANK/gi, "MFB");
};

export function calculateDiscount(amount: number, amountAfterDiscount: number) {
  if (amount <= 0) return 0;

  const discountPercentage = ((amount - amountAfterDiscount) / amount) * 100;

  return formatAmount(discountPercentage);
}

export function getModalHeight({
  count,
  offset,
  itemHeight,
  maxHeight = "80vh",
}: GetModalHeightParam) {
  const height = (count || 0) * itemHeight + offset;

  return height <= screen.height - itemHeight ? `${height}px` : maxHeight;
}

export const abrevMonthsObj = {
  Jan: 1,
  Feb: 2,
  Mar: 3,
  Apr: 4,
  May: 5,
  Jun: 6,
  Jul: 7,
  Aug: 8,
  Sep: 9,
  Oct: 10,
  Nov: 11,
  Dec: 12,
};

export const monthMap = {
  Jan: "January",
  Feb: "February",
  Mar: "March",
  Apr: "April",
  May: "May",
  Jun: "June",
  Jul: "July",
  Aug: "August",
  Sep: "September",
  Oct: "October",
  Nov: "November",
  Dec: "December",
} as Record<string, string>;

export function dateFormatterWithHyphen(rawDate: string | Date) {
  const date = new Date(rawDate);

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `${day}-${month}-${year}`;
}

export const currentMonthFistAndLastDay = () => {
  const now = new Date();
  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  return {
    endDate: formatDate(lastDay),
    startDate: formatDate(firstDay),
  };
};

export const getResolution = (date?: DateProps) => {
  if (!date || !date.startDate || !date.endDate) return "";

  const parseDate = (dateStr: string) => {
    const [year, month, day] = dateStr.split("-").map(Number);

    return new Date(year, month - 1, day);
  };

  const start = parseDate(date.startDate);
  const end = parseDate(date.endDate);

  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays <= 1) {
    return "hour";
  } else if (diffDays <= 7) {
    return "day";
  } else if (diffDays <= 31) {
    return "week";
  } else if (diffDays <= 365) {
    return "month";
  } else {
    return "year";
  }
};

export function shortenNumber(num: number, shortenFrom = 1e3) {
  if (num >= 1e18 && num >= shortenFrom) {
    // Quintillions
    return `${formatAmount(num / 1e18)}Qi`;
  } else if (num >= 1e15 && num >= shortenFrom) {
    // Quadrillions
    return `${formatAmount(num / 1e15)}Q`;
  } else if (num >= 1e12 && num >= shortenFrom) {
    // Trillions
    return `${formatAmount(num / 1e12)}T`;
  } else if (num >= 1e9 && num >= shortenFrom) {
    // Billions
    return `${formatAmount(num / 1e9)}B`;
  } else if (num >= 1e6 && num >= shortenFrom) {
    // Millions
    return `${formatAmount(num / 1e6)}M`;
  } else if (num >= 1e3 && num >= shortenFrom) {
    // Thousands
    return `${formatAmount(num / 1e3)}k`;
  } else {
    // Less than a thousand, return as is
    return formatAmount(num);
  }
}

export function formatGraphData(
  type: string,
  current: boolean,
  data: Array<{
    xLabel: string;
    yValue: number;
  }>
) {
  const now = new Date();
  const y = [];
  const x = [];
  if (type === "hour") {
    let count = 0;
    for (let i = 0; i < data.length; i += 4) {
      let ySum = 0;
      for (let e = 0; e < 4; e++) {
        if (!data[count]) continue;
        ySum = ySum + data[count]?.yValue || 0;
        count++;
      }
      if (!data[count]) continue;
      const time = data[count]?.xLabel?.split(" - ")?.[1]?.split(":")[0];
      x.push(`${Number(time) % 12 || 12}${Number(time) > 11 ? "pm" : "am"}`);
      y.push(ySum);
    }

    return { x, y };
  }

  if (type === "week") {
    for (let i = 0; i < data.length; i++) {
      x.push(`Week ${i + 1}`);
      y.push(data[i].yValue);
    }

    return { x, y };
  }
  if (type === "month") {
    for (let i = 0; i < data.length; i++) {
      const [month, year] = data[i].xLabel.split("/");
      const thisYear = now.getFullYear();

      if (year === (current ? thisYear : thisYear - 1).toString()) {
        x.push(Object.keys(monthMap)[parseInt(month) - 1]);
        y.push(data[i].yValue);
      }
    }

    return { x, y };
  }

  return { x: [], y: [] };
}

// export const tooltipTitleFormatter = (
//   value: string,
//   resolution: string,
//   context: AxisValueFormatterContext,
//   duration?: DropdownOption<DateProps>
// ) => {
//   if (context?.location !== "tooltip") return value;

//   const now = new Date();
//   if (!duration?.name?.includes("Last")) {
//     if (resolution === "month")
//       return `${monthMap[value]} ${now.getFullYear()}`;
//     if (resolution === "week")
//       return `${value} - ${
//         Object.values(monthMap)[now.getMonth()]
//       } ${now.getFullYear()}`;
//     if (resolution === "hour")
//       return `${value} - ${now.getDate()}${getDaySuffix(now.getDate())} ${
//         Object.values(monthMap)[now.getMonth()]
//       } ${now.getFullYear()}`;
//   }

//   if (resolution === "month")
//     return `${monthMap[value]} ${now.getFullYear() - 1}`;
//   if (resolution === "week")
//     return `${value} - ${
//       Object.values(monthMap)[now.getMonth() - 1]
//     } ${now.getFullYear()}`;
//   if (resolution === "hour")
//     return `${value} - ${now.getDate()}${getDaySuffix(now.getDate() - 1)} ${
//       Object.values(monthMap)[now.getMonth()]
//     } ${now.getFullYear()}`;

//   return value;
// };

export function dateDifference(arg?: DateProps): string {
  const { startDate, endDate } = arg || {};
  // Parse the date strings 'DD-MM-YYYY' into JavaScript Date objects
  if (!startDate || !endDate) return "";

  const [startYear, startMonth, startDay] = startDate.split("-").map(Number);
  const [endYear, endMonth, endDay] = endDate.split("-").map(Number);

  const start = new Date(startYear, startMonth - 1, startDay);
  const end = new Date(endYear, endMonth, endDay);

  const msInDay = 24 * 60 * 60 * 1000;

  // Calculate the difference in milliseconds
  const timeDiff = end.getTime() - start.getTime();

  // Calculate the difference in days
  const daysDiff = Math.floor(timeDiff / msInDay);

  // Calculate the difference in months
  const yearDiff = end.getFullYear() - start.getFullYear();
  const monthDiff = end.getMonth() - start.getMonth();
  const dayDiff = end.getDate() - start.getDate();

  let totalMonths = yearDiff * 12 + monthDiff;
  if (dayDiff < 0) totalMonths -= 1;

  // Calculate the difference in years
  let yearsDiff = yearDiff;
  if (
    end.getMonth() < start.getMonth() ||
    (end.getMonth() === start.getMonth() && end.getDate() < start.getDate())
  ) {
    yearsDiff -= 1;
  }

  // Automatically determine the appropriate unit
  if (yearsDiff >= 1) {
    return `${yearsDiff} year${yearsDiff > 1 ? "s" : ""}`;
  } else if (totalMonths >= 1) {
    return `${totalMonths} month${totalMonths > 1 ? "s" : ""}`;
  } else {
    return `${daysDiff} day${daysDiff > 1 ? "s" : ""}`;
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function deepEqual(obj1: any, obj2: any) {
  if (obj1 === obj2) return true;

  if (
    typeof obj1 !== "object" ||
    typeof obj2 !== "object" ||
    obj1 === null ||
    obj2 === null
  ) {
    return false;
  }

  const entry1 = Object.entries(obj1);
  const entry2 = Object.entries(obj2);
  if (entry1.length !== entry2.length) return false;

  for (const [key, value] of entry1) {
    if (typeof obj1[key] === "object" && !deepEqual(obj1[key], obj2[key])) {
      return false;
    } else if (value !== obj2[key]) return false;
  }

  return true;
}

export function areArraysEqual(
  array1: string[] | number[] | boolean[],
  array2: string[] | number[] | boolean[]
): boolean {
  if (array1.length !== array2.length) {
    return false;
  }

  const sortedArray1 = [...array1].sort();
  const sortedArray2 = [...array2].sort();

  return sortedArray1.every((item, index) => item === sortedArray2[index]);
}

export function getGreeting() {
  const now = new Date();
  const hours = now.getHours();

  if (hours < 12) {
    return "Good morning";
  } else if (hours < 16) {
    return "Good afternoon";
  } else if (hours < 21) {
    return "Good evening";
  } else {
    return "Good night";
  }
}

export function getNearestISODate(input: string) {
  const daysMap: Record<string, number> = {
    MON: 1,
    TUE: 2,
    WED: 3,
    THUR: 4,
    FRI: 5,
    SAT: 6,
    SUN: 0,
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upperInput = input.toUpperCase();

  // If input is a day abbreviation (MON, TUE, etc.)
  if (daysMap.hasOwnProperty(upperInput)) {
    const targetDay = daysMap[upperInput];
    const currentDay = today.getDay(); // 0 (Sun) - 6 (Sat)
    let diff = targetDay - currentDay;

    // Adjust to nearest date (past or future)
    if (diff > 3) diff -= 7;
    if (diff < -3) diff += 7;

    const nearestDate = new Date(today);
    nearestDate.setDate(today.getDate() + diff);
    return nearestDate.toISOString();
  }

  // Otherwise, try to parse as a normal date
  const parsedDate = new Date(input);
  if (!isNaN(parsedDate.getTime())) {
    parsedDate.setHours(0, 0, 0, 0);
    return parsedDate.toISOString();
  }
}
