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
