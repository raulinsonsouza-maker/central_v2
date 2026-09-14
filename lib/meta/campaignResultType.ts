/**
 * Shared Meta campaign classification used by Análise (vendas) and Social Media (engajamento).
 * Mirrors the heuristic previously inline in /api/clientes/[id]/campanhas.
 */

export type CampaignResultType = "vendas" | "leads" | "conversas" | "visitas" | "alcance";

export type CampaignMetricInput = {
  purchases: number;
  leads: number;
  conversas: number;
  profileVisits: number;
};

export function deriveCampaignResultType(
  v: CampaignMetricInput,
  nome: string
): CampaignResultType {
  if (v.purchases > 0) return "vendas";
  // Dominant metric wins between leads vs conversas: WhatsApp messaging campaigns
  // often register a handful of incidental "leads" alongside hundreds of real conversas
  // (and vice-versa for lead-form campaigns). Pick whichever is materially bigger.
  if (v.leads > 0 && v.leads >= v.conversas) return "leads";
  // Same rule for profileVisits vs conversas (Instagram engagement campaigns).
  if (v.profileVisits > v.conversas) return "visitas";
  if (v.conversas > 0) return "conversas";
  if (v.leads > 0) return "leads";
  if (v.profileVisits > 0) return "visitas";
  const n = nome.toLowerCase();
  if (/whatsapp|mensagem|message/.test(n)) return "conversas";
  // Sales by name (zero-purchase days in period still count as vendas spend)
  if (
    /\[venda\]|\bvendas?\b|cat[aá]logo|catalog|convers[aã]o|conversion|purchase/.test(n) &&
    !/engajamento|engagement|perfil|alcance|reach|awareness/.test(n)
  ) {
    return "vendas";
  }
  if (/instagram|perfil|engajamento|engagement|alcance|reach|awareness/.test(n)) return "alcance";
  return "alcance";
}

/** Campanhas de engajamento (visitas ao perfil / alcance) — vão para Social Media no Mata Sede. */
export function isEngajamentoResultType(type: CampaignResultType): boolean {
  return type === "visitas" || type === "alcance";
}

/** Campanhas de vendas — vão para Análise no Mata Sede. */
export function isVendasResultType(type: CampaignResultType): boolean {
  return type === "vendas";
}
