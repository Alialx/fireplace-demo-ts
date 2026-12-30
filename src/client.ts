const BASE_URL = "https://api.example.com";

export interface Order {
  id: number;
  total: number;
  customer: { email: string };
}

export async function getOrder(orderId: number): Promise<Order> {
  const response = await fetch(`${BASE_URL}/orders/${orderId}`);
  if (!response.ok) throw new Error(`Orders API answered ${response.status}`);
  return (await response.json()) as Order;
}
