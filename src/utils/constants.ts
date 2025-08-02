export const PERSISTED_STATES = ["user"];

export const ITEMS_PER_PAGE = 10;
export const DEFAULT_DEBOUNCE_DELAY = 300;

export const STALE_TIME = 1800000;
export const OTP_COUNTDOWN_DURATION = 180;
export const GET_BANK_LIST_STALE_TIME = 86400000;

export const DEFAULT_DROPDOWN_WIDTH = 200;
export const DEFAULT_DROPDOWN_MAX_HEIGHT = 290;

export const BUSINESS_ROUTE_PARAM_PREFIX = "/:businessId/:branchId";

export const COMING_SOON_TEXT = "Coming soon 😅";

export const orderStatusColors = (
  status: string
): { badge: string; dot: string } => {
  switch (status) {
    case "PENDING":
      return { badge: "bg-[#FFFAEB] text-[#B54708]", dot: "bg-[#F79009]" };
    case "pending":
      return { badge: "bg-[#FFFAEB] text-[#B54708]", dot: "bg-[#F79009]" };
    case "COMPLETED":
      return { badge: "bg-success50 text-success700", dot: "bg-success500" };
    case "completed":
      return { badge: "bg-success50 text-success700", dot: "bg-success500" };
      case "ACCEPTED":
      return { badge: "bg-success50 text-success700", dot: "bg-success500" };
    case "Accepted":
      return { badge: "bg-success50 text-success700", dot: "bg-success500" };
    case "ONGOING":
      return { badge: "bg-[#F4F3FF] text-[#5925DC]", dot: "bg-[#7A5AF8]" };
    case "ongoing":
      return { badge: "bg-[#F4F3FF] text-[#5925DC]", dot: "bg-[#7A5AF8]" };
    case "PAID":
      return { badge: "bg-[#ECFDF3] text-[#027A48]", dot: "bg-[#12B76A]" };
    case "paid":
      return { badge: "bg-[#ECFDF3] text-[#027A48]", dot: "bg-[#12B76A]" };
    case "in transit":
      return { badge: "bg-[#EFF8FF] text-[#175CD3]", dot: "bg-[#2E90FA]" };
    case "IN_TRANSIT":
      return { badge: "bg-[#EFF8FF] text-[#175CD3]", dot: "bg-[#2E90FA]" };
    default:
      return { badge: "bg-[#FFFAEB] text-[#B54708]", dot: "bg-[#F79009]" };
  }
};

export const NAIRA = "₦";
