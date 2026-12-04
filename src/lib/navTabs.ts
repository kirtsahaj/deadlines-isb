export const ASSIGNMENTS = { to: "/deadlines", label: "Assignments" } as const;
export const CLASSES = { to: "/schedule", label: "Classes" } as const;

/**
 * Bottom tabs: Assignments, then Classes (roster-only). Placements was removed on 4 Dec 2026
 * after structured placements ended (the route redirects to Assignments).
 * Until the roster answer has actually arrived (loading or failed), show no tabs.
 */
export function navTabs(term5: { data?: { inRoster: boolean } | undefined }) {
  if (!term5.data) return [];
  return term5.data.inRoster ? [ASSIGNMENTS, CLASSES] : [ASSIGNMENTS];
}
