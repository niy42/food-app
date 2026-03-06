/* eslint-disable @typescript-eslint/no-explicit-any */
import { request } from "./api";
import { apiMethod } from "@/constants";
const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";

const checkout = `${apiUrl}/checkout`;
const cart = `${apiUrl}/cart`;
const url = {
  root: `${apiUrl}/orders`,
  order: `${apiUrl}/order`,
  addCheckout: `${cart}/add`,
  removeCheckout: `${cart}/remove`,
  initializePayment: `${checkout}`,
  verifyPayment: `${checkout}/verify`,
  rateMeal: `${apiUrl}/ratings`,
};

interface AddCheckoutProps {
  pantryItemId: number;
  quantity: number;
}

interface RemoveCheckoutProps {
  pantryItemId: number;
  checkoutItemId: number;
}

interface VerifyOrderProps {
  reference: string;
}

export const getBusinessOrders = (data: {
  status?: string;
  page?: number;
  limit?: number;
  startDate?: string;
  endDate?: string;
  employeeId?: string;
}) => {
  return request(url.root, data, apiMethod.GET);
};

export const addToCheckout = (data: AddCheckoutProps) => {
  return request(url.addCheckout, data, apiMethod.POST);
};

export const removeFromCheckout = (data: RemoveCheckoutProps) => {
  return request(url.removeCheckout, data, apiMethod.DELETE);
};

export const fetchCheckout = () => {
  return request(cart, {}, apiMethod.GET);
};

export const initializeOrderPayment = (data: {
  applyMealCredit: boolean;
  delivery_frequency?: string;
  delivery_window?: string;
}) => {
  return request(url.initializePayment, data, apiMethod.POST);
};

export const verifyOrderPayment = (data: VerifyOrderProps) => {
  return request(url.verifyPayment, data, apiMethod.POST);
};

export const getSingleOrder = (data: { orderId: number }) => {
  return request(url.order, data, apiMethod.GET);
};
export const rateMeal = (data: {
  value: number;
  comment: string;
  pantryItemId: number;
}) => {
  return request(url.rateMeal, data, apiMethod.POST);
};
