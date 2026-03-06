export interface AllCheckoutDataItem {
  id: number;
  bd_invoice_procurement_id: string;
  vendor_status: "PENDING" | "APPROVED" | "REJECTED" | string;
  quantity: number;
  allergyNote: string | null;
  customerIdentifier: string | null;
  createdAt: string;
  updatedAt: string;
  checkout: Checkout;
  pantryItem: PantryItem;
  checked: boolean;
}

export interface Checkout {
  id: number;
  reference_no: string | null;
  business_reference_no: string | null;
  bd_invoice_id: string;
  processed: boolean;
  total_cost: string;
  total_amount_paid: string;
  total_amount_by_employee: string;
  total_amount_by_management: string;
  management_percentage: string;
  member_percentage: string;
  delivery_frequency: string | null;
  delivery_window: string | null;
  createdAt: string;
  updatedAt: string;
  user: User;
  business: BusinessSummary;
}

export interface User {
  id: number;
  first_name: string;
  last_name: string;
  address: string | null;
  email: string;
  phone_no: string;
  avatarUrl: string;
}

export interface BusinessSummary {
  id: number;
  name?: string;
}

export interface Role {
  id: number;
  name: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface Group {
  id: number;
  name: string;
  is_default: boolean;
  management_percentage: string;
  member_percentage: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface Invitee {
  id: number;
  first_name: string;
  last_name: string;
  address: string | null;
  email: string;
  phone_no: string;
  avatarUrl: string;
  isActive: boolean;
  orderPausedTill: string | null;
  role: Role;
  group: Group;
  checkouts: Checkout[];
}

export interface TeamMember {
  id: number;
  email?: string;
  token?: string;
  accepted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string | null;
  role?: Role;
  invitee?: Invitee;
  image?: string;
  name?: string;
}

export type AllCheckoutData = AllCheckoutDataItem[];

export interface ApiResponse {
  status: string;
  message: string;
  data: PantryItem[];
}

export interface PantryItem {
  id: number;
  bd_product_id: string;
  bd_branch_id: string | null;
  name: string;
  price: number;
  imageUrl: string;
  category?: string;
  price_tier: string[] | string | null;
  isActive: boolean;
  description: string;
  cuisine_type: string | null;
  allergy_note: string | null;
  preparation_time: string | null;
  dietary: string | null;
  isLocal: boolean;
  isContinental: boolean;
  isFitFamMeals: boolean;
  isGlutenIntolerantOrSensitive: boolean;
  isHalal: boolean;
  isKosher: boolean;
  isVegetarian: boolean;
  isVegan: boolean;
  isDiabetic: boolean;
  isLactoseIntolerant: boolean;
  isSugarFree: boolean;
  isPescatarian: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  business: Business;
  sides: Side[];
  optionalIngredients: OptionalIngredient[];
  pantryCategoryName?: string;
  pantryCategoryId?: number;
}

export interface Business {
  id: number;
  bd_branch_id: string | null;
  bd_customer_id: string | null;
  bd_open_invoice_id: string | null;
  bd_vendor_id: string;
  bd_vendor_active: boolean;
  name: string;
  email: string;
  phone_no: string;
  registration_number: string | null;
  address: string;
  state: string | null;
  country: string | null;
  operating_hours: string | null;
  delivery_schedule: DeliverySchedule | null;
  logoUrl: string | null;
  preferred_budget: string | null;
  management_percentage: number;
  member_percentage: number;
  allowEmailNotification: boolean;
  allowPushNotification: boolean;
  orderNotificationTime: number;
  invite_token: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export type DeliverySchedule = Record<string, string[]>;

export interface Side {
  id: number;
  name: string;
  price: string;
  isAvailable: boolean;
  imageUrl: string | null;
  description: string | null;
  pantryId: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface OptionalIngredient {
  id: number;
  name: string;
  isRemovable: boolean;
  imageUrl: string | null;
  description: string | null;
  pantryId: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}
