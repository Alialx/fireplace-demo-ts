import { getOrder } from "./client";

export async function receiptRecipient(orderId: number): Promise<string> {
  const { customer } = await getOrder(orderId);
  return customer.email.toLowerCase();
}

export function receiptSubject(orderId: number): string {
  return `Receipt for order ${orderId}`;
}
