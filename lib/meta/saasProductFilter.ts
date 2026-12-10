/**
 * Filtro por produto SaaS dentro da conta compartilhada (ex.: Ferramentas Symbius: [RADAR] e [TEMARK]).
 * A separação é feita pelo nome da campanha, preservando 1 conta Meta e 1 painel consolidado com seletor.
 */

export type SaasProduct = "todos" | "radar" | "temark";

export const SAAS_PRODUCTS: Array<{
  id: SaasProduct;
  label: string;
  shortLabel: string;
  trialLabel: string;
}> = [
  { id: "todos", label: "Operação SaaS (Todos)", shortLabel: "Todos", trialLabel: "Trials" },
  { id: "radar", label: "Radar · 15d", shortLabel: "Radar", trialLabel: "Trials (15 dias)" },
  { id: "temark", label: "Temark · 7d", shortLabel: "Temark", trialLabel: "Trials (7 dias)" },
];

export function normalizeSaasProduct(value?: string | null): SaasProduct {
  const v = (value ?? "").toLowerCase().trim();
  if (v === "radar" || v === "temark") return v;
  return "todos";
}

export function detectSaasProduct(campaignName?: string | null): "radar" | "temark" | "outro" {
  const n = (campaignName ?? "").toLowerCase();
  if (/\[temark\]|\btemark\b/.test(n)) return "temark";
  if (/\[radar\]|\bradar\b/.test(n)) return "radar";
  return "outro";
}

export function matchesSaasProduct(
  campaignName?: string | null,
  produto?: string | null
): boolean {
  const target = normalizeSaasProduct(produto);
  if (target === "todos") return true;
  return detectSaasProduct(campaignName) === target;
}

export function getSaasTrialLabel(produto?: string | null): string {
  const target = normalizeSaasProduct(produto);
  return SAAS_PRODUCTS.find((p) => p.id === target)?.trialLabel ?? "Trials";
}
