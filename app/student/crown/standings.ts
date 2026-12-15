export type ClassLead = { id: string; name: string; lead: number; crowned: boolean };
export type Standings = { resets_at: string; solved: number; classes: ClassLead[] };

export function crownStatus({ lead, crowned }: ClassLead, solved: number) {
  if (crowned) return `You hold the crown · ${solved} solved`;
  if (!lead) return "Be first to solve a question today!";
  if (lead === solved) return `Tied at ${lead} · Solve 1 more to win`;
  return `You ${solved} · Lead ${lead} · Solve ${lead + 1 - solved} more`;
}
