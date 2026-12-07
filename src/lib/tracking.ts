export const TRACKING_STEPS = [
  "Pedido realizado",
  "Pagamento confirmado",
  "Em aquisição",
  "Produto adquirido",
  "Em transporte",
  "Chegada ao destino",
  "Encomenda concluída",
] as const;

export type StepState = "done" | "current" | "pending";

/** currentIndex = index of the step the order is in now; -1 when there is no order. */
export function trackingStates(currentIndex: number): StepState[] {
  return TRACKING_STEPS.map((_, i) =>
    currentIndex < 0 ? "pending" : i < currentIndex ? "done" : i === currentIndex ? "current" : "pending",
  );
}

export function normalizeTrackingCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, "");
}
