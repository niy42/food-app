/* eslint-disable @typescript-eslint/no-explicit-any */
import { request } from "./api";
import { API_URL } from "../env";
import { apiMethod } from "@/constants";

const enum url {
  orders = `${API_URL}/orders`,
  order = `${API_URL}/order`,
  checkout = `${API_URL}/checkout`,
  cart = `${API_URL}/cart`,
  addCheckout = `${url.cart}/add`,
  removeCheckout = `${url.cart}/remove`,
  initializePayment = `${url.checkout}`,
  verifyPayment = `${url.checkout}/verify`,
}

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

export const getBusinessOrders = () => {
  return request(url.orders, {}, apiMethod.GET);
};

export const addToCheckout = (data: AddCheckoutProps) => {
  return request(url.addCheckout, data, apiMethod.POST);
};

export const removeFromCheckout = (data: RemoveCheckoutProps) => {
  return request(url.removeCheckout, data, apiMethod.DELETE);
};

export const fetchCheckout = () => {
  return request(url.cart, {}, apiMethod.GET);
};

export const initializeOrderPayment = () => {
  return request(url.initializePayment, {}, apiMethod.POST);
};

export const verifyOrderPayment = (data: VerifyOrderProps) => {
  return request(url.verifyPayment, data, apiMethod.POST);
};

export const getSingleOrder = (data: {orderId: number}) => {
return request(url.order, data, apiMethod.GET);

}