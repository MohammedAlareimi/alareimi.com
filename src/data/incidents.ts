// Real incidents from running this site. Add new ones as they happen.
export const incidents = [
  {
    date: '2026-11-29',
    severity: 'Low',
    title: 'Dependabot PR blocked by CI',
    detail: 'A TypeScript major upgrade broke peer dependencies. The pipeline failed the PR before anything shipped; major TypeScript bumps are now held.',
    status: 'Closed',
  },
  {
    date: '2026-11-29',
    severity: 'Medium',
    title: 'First deploy failed: no route configured',
    detail: 'Wrangler had no workers.dev subdomain and no route to publish to. Fixed by binding the Worker to the custom domains in config.',
    status: 'Closed',
  },
];
