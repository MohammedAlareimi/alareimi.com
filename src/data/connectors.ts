// Data connectors = the tools I use. Status and dates are derived at build time from
// career events (tools: [...]) and projects (stack, data_sources, tags), so nothing is kept twice.
// Only `learning` is set by hand: a tool I'm picking up but haven't used in real work yet.
import type { CollectionEntry } from 'astro:content';
import { career } from './career';

export const connectorCatalogue = {
  sentinel: { name: 'Microsoft Sentinel', category: 'SIEM', about: 'Cloud SIEM: analytics rules, workbooks, playbooks and health monitoring.' },
  splunk: { name: 'Splunk', category: 'SIEM', about: 'SIEM search, dashboards and detections.' },
  defenderxdr: { name: 'Microsoft Defender XDR', category: 'XDR', about: 'Endpoint and identity detections, device investigation and hunting.' },
  elastic: { name: 'Elastic Security', category: 'SIEM', aliases: ['Elastic SIEM'], about: 'Open SIEM, used for detection and triage.' },
  kql: { name: 'KQL', category: 'Query', about: 'Kusto Query Language: detections, hunts and workbooks in Sentinel and Defender.' },
  spl: { name: 'SPL', category: 'Query', about: 'Splunk Search Processing Language.' },
  logicapps: { name: 'Azure Logic Apps', category: 'Automation', about: 'Playbooks and incident automation (SOAR).' },
  azuremonitor: { name: 'Azure Monitor', category: 'Monitoring', about: 'Workbooks, alerts and health telemetry.' },
  powerbi: { name: 'Power BI', category: 'Reporting', about: 'Dashboards for security leaders.' },
  servicenow: { name: 'ServiceNow', category: 'ITSM', about: 'Incident ticketing, fed automatically from the SIEM.' },
  jira: { name: 'Jira', category: 'ITSM', about: 'Engineering work tracking.' },
  azure: { name: 'Microsoft Azure', category: 'Cloud', about: 'Cloud platform: monitoring, resources and investigation.' },
  entra: { name: 'Entra ID', category: 'Identity', about: 'Identity: sign-in and account investigation.' },
  aws: { name: 'AWS', category: 'Cloud', about: 'Cloud detections and alert tuning.' },
  gitlab: { name: 'GitLab CI/CD', category: 'As code', about: 'Version-controlled, pipeline-deployed security content.' },
  azuredevops: { name: 'Azure DevOps', category: 'As code', about: 'Repos and pipelines for security content.' },
  githubactions: { name: 'GitHub Actions', category: 'As code', about: 'CI gates and automated deploys.' },
  cloudflare: { name: 'Cloudflare', category: 'Cloud', aliases: ['Cloudflare Workers'], about: 'Edge hosting, headers and DNS.' },
  misp: { name: 'MISP', category: 'Threat intel', about: 'Threat-intelligence sharing platform.' },
  python: { name: 'Python', category: 'Language', learning: true, about: 'Scripting and automation; currently refreshing.' },
} as const satisfies Record<string, { name: string; category: string; about: string; aliases?: readonly string[]; learning?: boolean }>;

export type ConnectorId = keyof typeof connectorCatalogue;
export type ConnectorStatus = 'Connected' | 'Lab' | 'Learning';
export interface Usage { label: string; detail: string; href: string; when: string; work: boolean }
export interface Connector { id: ConnectorId; name: string; category: string; about: string; status: ConnectorStatus; last?: string; usage: Usage[] }

export const statusInfo: Record<ConnectorStatus, { pill: string; meaning: string }> = {
  Connected: { pill: 'pill-ok', meaning: 'Used in real work' },
  Lab: { pill: 'pill-info', meaning: 'Used in personal projects or exercises' },
  Learning: { pill: 'pill-warn', meaning: 'Currently learning' },
};

const WORK = new Set(['NHS England', 'Home Office']);
const norm = (s: string) => s.trim().toLowerCase();

/** Which connector (if any) a project's stack or tag item refers to. */
export function connectorFor(item: string): ConnectorId | undefined {
  const n = norm(item);
  return (Object.keys(connectorCatalogue) as ConnectorId[]).find((id) => {
    const c = connectorCatalogue[id] as { name: string; aliases?: readonly string[] };
    return norm(c.name) === n || (c.aliases ?? []).some((a) => norm(a) === n);
  });
}

export function buildConnectors(projects: CollectionEntry<'projects'>[]): Connector[] {
  const usage = new Map<ConnectorId, Usage[]>();
  const add = (id: ConnectorId, u: Usage) => usage.set(id, [...(usage.get(id) ?? []), u]);

  for (const e of career) {
    for (const id of e.tools ?? []) {
      add(id, { label: `${e.role}, ${e.source}`, detail: e.event, href: '/experience/', when: e.time, work: WORK.has(e.source) });
    }
  }
  for (const p of projects) {
    const d = p.data;
    const ids = new Set([...d.stack, ...(d.data_sources ?? []), ...d.tags].map(connectorFor).filter(Boolean) as ConnectorId[]);
    const when = (d.updated ?? d.date).toISOString().slice(0, 7);
    for (const id of ids) add(id, { label: `${d.title}`, detail: `${d.type} project`, href: `/projects/${p.id}/`, when, work: false });
  }

  const rank: Record<ConnectorStatus, number> = { Connected: 0, Lab: 1, Learning: 2 };
  return (Object.keys(connectorCatalogue) as ConnectorId[])
    .map((id) => {
      const c = connectorCatalogue[id] as { name: string; category: string; about: string; learning?: boolean };
      const u = (usage.get(id) ?? []).sort((a, b) => b.when.localeCompare(a.when));
      const status: ConnectorStatus = u.some((x) => x.work) ? 'Connected' : u.length ? 'Lab' : 'Learning';
      return { id, name: c.name, category: c.category, about: c.about, status, last: u[0]?.when, usage: u };
    })
    .filter((c) => c.usage.length || (connectorCatalogue[c.id] as { learning?: boolean }).learning)
    .sort((a, b) => rank[a.status] - rank[b.status] || b.usage.length - a.usage.length || a.name.localeCompare(b.name));
}

/** '2024-04' → 'Apr 2024'; '2026' → '2026'. */
export function fmtWhen(w?: string) {
  if (!w) return '—';
  const [y, m] = w.split('-');
  return m ? new Date(Number(y), Number(m) - 1).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }) : y;
}
