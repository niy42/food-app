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

export interface PantryItem {
  id: number;
  bd_product_id: string;
  bd_branch_id: string | null;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  price_tier: string | null;
  isActive: boolean;
  description: string;
  cuisine_type: string | null;
  allergy_note: string;
  preparation_time: string;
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
  business: BusinessSummary;
}

export type AllCheckoutData = AllCheckoutDataItem[];
