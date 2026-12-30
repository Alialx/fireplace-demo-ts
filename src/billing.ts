import { getOrder } from "./client";

export async function orderTotal(orderId: number): Promise<number> {
  const order = await getOrder(orderId);
  return order.total;
}

export async function totalWithTax(orderId: number, rate: number): Promise<number> {
  return Math.round((await orderTotal(orderId)) * (1 + rate) * 100) / 100;
}

export async function nextOrderId(orderId: number): Promise<number> {
  const order = await getOrder(orderId);
  return order.id + 1;
}
