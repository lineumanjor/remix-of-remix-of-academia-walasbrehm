import { describe, expect, it } from "vitest";
import { discountPercent, formatKz, PRODUCTS } from "@/lib/catalog";

describe("catalog", () => {
  it("formats kwanza prices with dot separators", () => {
    expect(formatKz(950000)).toBe("Kz 950.000");
    expect(formatKz(1200000)).toBe("Kz 1.200.000");
  });
  it("computes the discount shown on the card", () => {
    expect(discountPercent(PRODUCTS[0]!)).toBe(15);
    expect(discountPercent(PRODUCTS[1]!)).toBe(20);
  });
  it("only uses the three agreed availability states", () => {
    for (const p of PRODUCTS) expect(["Disponível", "Sob consulta", "Indisponível"]).toContain(p.availability);
  });
});
