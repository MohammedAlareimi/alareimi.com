// Data connectors = the tools I use. Status and dates are derived at build time from
// career events (tools: [...]) and projects (stack, data_sources, tags), so nothing is kept twice.
// Connected = appears in a work role. Lab = only in projects or exercises.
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
} as const satisfies Record<string, { name: string; category: string; about: string; aliases?: readonly string[] }>;

export type ConnectorId = keyof typeof connectorCatalogue;
export type ConnectorStatus = 'Connected' | 'Lab';
export interface Usage { label: string; detail: string; href: string; when: string }
export interface Connector { id: ConnectorId; name: string; category: string; about: string; status: ConnectorStatus; range: string; roles: Usage[]; evidence: Usage[] }

export const statusInfo: Record<ConnectorStatus, { pill: string; meaning: string }> = {
  Connected: { pill: 'pill-ok', meaning: 'Used in real work' },
  Lab: { pill: 'pill-info', meaning: 'Used in personal projects or exercises' },
};

const norm = (s: string) => s.trim().toLowerCase();
const NOW = String(new Date().getFullYear());

/** Which connector (if any) a project's stack or tag item refers to. */
export function connectorFor(item: string): ConnectorId | undefined {
  const n = norm(item);
  return (Object.keys(connectorCatalogue) as ConnectorId[]).find((id) => {
    const c = connectorCatalogue[id] as { name: string; aliases?: readonly string[] };
    return norm(c.name) === n || (c.aliases ?? []).some((a) => norm(a) === n);
  });
}

/** '2024-04' → 'Apr 2024'; '2026' → '2026'. */
export function fmtWhen(w?: string) {
  if (!w) return 'now';
  const [y, m] = w.split('-');
  return m ? new Date(Number(y), Number(m) - 1).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }) : y;
}

export function buildConnectors(projects: CollectionEntry<'projects'>[]): Connector[] {
  const roles = new Map<ConnectorId, Usage[]>();
  const evidence = new Map<ConnectorId, Usage[]>();
  const years = new Map<ConnectorId, string[]>();
  const push = <T>(m: Map<ConnectorId, T[]>, id: ConnectorId, v: T) => m.set(id, [...(m.get(id) ?? []), v]);

  for (const e of career) {
    for (const id of e.tools ?? []) {
      if (e.type === 'Role') {
        push(roles, id, { label: `${e.role}, ${e.source}`, detail: `${fmtWhen(e.time)} to ${fmtWhen(e.end)}`, href: '/experience/', when: e.time });
        push(years, id, e.time.slice(0, 4));
        push(years, id, e.end ? e.end.slice(0, 4) : NOW);
      } else {
        push(evidence, id, { label: e.event, detail: `${e.role}, ${e.source}`, href: '/experience/', when: e.time });
        push(years, id, e.time.slice(0, 4));
      }
    }
  }
  for (const p of projects) {
    const d = p.data;
    const ids = new Set([...d.stack, ...(d.data_sources ?? []), ...d.tags].map(connectorFor).filter(Boolean) as ConnectorId[]);
    const when = (d.updated ?? d.date).toISOString().slice(0, 7);
    for (const id of ids) {
      push(evidence, id, { label: d.title, detail: `${d.type} project`, href: `/projects/${p.id}/`, when });
      push(years, id, when.slice(0, 4));
    }
  }

  return (Object.keys(connectorCatalogue) as ConnectorId[])
    .map((id) => {
      const c = connectorCatalogue[id] as { name: string; category: string; about: string };
      const r = (roles.get(id) ?? []).sort((a, b) => b.when.localeCompare(a.when));
      const ev = (evidence.get(id) ?? []).sort((a, b) => b.when.localeCompare(a.when));
      const ys = (years.get(id) ?? []).sort();
      const range = ys.length ? (ys[0] === ys[ys.length - 1] ? ys[0] : `${ys[0]} to ${ys[ys.length - 1]}`) : '';
      return { id, name: c.name, category: c.category, about: c.about, status: (r.length ? 'Connected' : 'Lab') as ConnectorStatus, range, roles: r, evidence: ev };
    })
    .filter((c) => c.roles.length || c.evidence.length)
    .sort((a, b) => (a.status === b.status ? 0 : a.status === 'Connected' ? -1 : 1) || b.roles.length - a.roles.length || b.evidence.length - a.evidence.length || a.name.localeCompare(b.name));
}
