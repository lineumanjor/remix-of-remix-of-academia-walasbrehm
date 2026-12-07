import { describe, expect, it } from "vitest";
import { TRACKING_STEPS, trackingStates } from "@/lib/tracking";

describe("order tracking", () => {
  it("has exactly the 7 agreed steps in order", () => {
    expect(TRACKING_STEPS).toEqual([
      "Pedido realizado",
      "Pagamento confirmado",
      "Em aquisição",
      "Produto adquirido",
      "Em transporte",
      "Chegada ao destino",
      "Encomenda concluída",
    ]);
  });

  it("marks earlier steps done and the current one active", () => {
    expect(trackingStates(2)).toEqual(["done", "done", "current", "pending", "pending", "pending", "pending"]);
  });

  it("shows every step pending when there is no order", () => {
    expect(trackingStates(-1).every((s) => s === "pending")).toBe(true);
  });
});
