// Formata pontos do jeito falado: 5000 -> "5 mil", 1000000 -> "1 milhão"
export function formatPoints(value) {
  if (value === 0) return "0";
  if (value >= 1_000_000) {
    const millions = value / 1_000_000;
    const text = millions.toLocaleString("pt-BR", { maximumFractionDigits: 3 });
    return `${text} ${millions >= 2 ? "milhões" : "milhão"}`;
  }
  return `${(value / 1000).toLocaleString("pt-BR")} mil`;
}
