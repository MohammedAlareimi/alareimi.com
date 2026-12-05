// Sentinel-style labels for project status and type. One place, used by every page.
export const statusPill = {
  live: ['Enabled', 'pill-ok'],
  completed: ['Enabled', 'pill-ok'],
  'in-progress': ['Preview', 'pill-warn'],
  archived: ['Disabled', 'pill-muted'],
} as const;

export const ruleTypes = ['Personal', 'Lab', 'Exercise', 'Production'] as const;
export type RuleType = (typeof ruleTypes)[number];
