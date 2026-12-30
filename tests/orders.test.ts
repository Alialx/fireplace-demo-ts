import { beforeEach, expect, test, vi } from "vitest";
import { nextOrderId, orderTotal, totalWithTax } from "../src/billing";
import { receiptRecipient, receiptSubject } from "../src/receipts";

const ORDER = { id: 7, total: 20, customer: { email: "Sam@Example.com" } };

beforeEach(() => {
  vi.stubGlobal("fetch", async () => Response.json(ORDER));
});

test("order total", async () => {
  expect(await orderTotal(7)).toBe(20);
});

test("total with tax", async () => {
  expect(await totalWithTax(7, 0.1)).toBe(22);
});

test("next order id", async () => {
  expect(await nextOrderId(7)).toBe(8);
});

test("receipt recipient", async () => {
  expect(await receiptRecipient(7)).toBe("sam@example.com");
});

test("receipt subject", () => {
  expect(receiptSubject(7)).toBe("Receipt for order 7");
});
