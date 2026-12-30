const BASE_URL = "https://api.example.com";

export interface Order {
  id: number;
  total: number;
  customer: { email: string };
}

interface RawOrder {
  id: number | string;
  total?: number;
  amount?: { value: number; currency: string };
  customer: { email?: string; contact_email?: string };
}

function normalizeOrder(raw: unknown): Order {
  const order = raw as RawOrder;
  return {
    id: typeof order.id === "string" ? Number(order.id) : order.id,
    total: order.amount !== undefined ? order.amount.value : (order.total as number),
    customer: {
      email: (order.customer.email ?? order.customer.contact_email) as string,
    },
  };
}

export async function getOrder(orderId: number): Promise<Order> {
  const response = await fetch(`${BASE_URL}/orders/${orderId}`);
  if (!response.ok) throw new Error(`Orders API answered ${response.status}`);
  const raw: unknown = await response.json();
  return normalizeOrder(raw);
}
