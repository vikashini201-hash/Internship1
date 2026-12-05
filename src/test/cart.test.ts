import { describe, expect, it } from "vitest";
import { addLine, cartTotal, changeQty, removeLine } from "@/lib/cart";

describe("cart", () => {
  it("keeps each size as its own line with its own price", () => {
    let c = addLine([], { name: "Lotus Crunch", option: "Medium", unitPrice: 319 });
    c = addLine(c, { name: "Lotus Crunch", option: "Large", unitPrice: 419 });
    expect(c).toHaveLength(2);
    expect(cartTotal(c)).toBe(738);
  });
  it("adding the same item again increases quantity", () => {
    let c = addLine([], { name: "Mango", unitPrice: 139 });
    c = addLine(c, { name: "Mango", unitPrice: 139 });
    expect(c[0]?.qty).toBe(2);
    expect(cartTotal(c)).toBe(278);
  });
  it("decreasing to zero or removing drops the line", () => {
    const c = addLine([], { name: "Mango", unitPrice: 139 });
    const key = c[0]?.key ?? "";
    expect(changeQty(c, key, -1)).toHaveLength(0);
    expect(removeLine(c, key)).toHaveLength(0);
  });
});

import { orderWhatsAppLink } from "@/lib/cart";
describe("buy via WhatsApp", () => {
  it("sends items, quantities and total to 918300830201", () => {
    let c = addLine([], { name: "Lotus Crunch", option: "Large", unitPrice: 419 });
    c = addLine(c, { name: "Mango", unitPrice: 139 });
    c = addLine(c, { name: "Mango", unitPrice: 139 });
    const url = orderWhatsAppLink(c, "918300830201");
    expect(url.startsWith("https://wa.me/918300830201?text=")).toBe(true);
    const text = decodeURIComponent(url.split("text=")[1] ?? "");
    expect(text).toContain("Lotus Crunch (Large) x 1 = ₹419");
    expect(text).toContain("Mango x 2 = ₹278");
    expect(text).toContain("Total: ₹697");
  });
});
