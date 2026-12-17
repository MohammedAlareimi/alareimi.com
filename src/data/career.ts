// Career events, shown as log rows. CV-level wording only.
// Rule: Home Office = employer, job title and high-level work already public on LinkedIn.
// No system names, internal details or anything not already public.
import type { ConnectorId } from './connectors';

export type Source = 'NHS England' | 'Home Office' | 'Education' | 'Training';

export type EventType = 'Role' | 'Achievement' | 'Certification' | 'Exercise' | 'Education';

export interface CareerEvent {
  time: string; // YYYY-MM (or YYYY)
  end?: string; // roles only: YYYY-MM, or omitted while current
  source: Source;
  type: EventType;
  role: string;
  event: string;
  tools?: ConnectorId[]; // roles: what the role used day to day; achievements: what that piece of work used
}

// Roles carry role-level tools. Achievements carry only the tools that specific work used.
export const career: CareerEvent[] = [
  { time: '2026-04', source: 'Home Office', type: 'Role', role: 'Associate DevOps Engineer (Security, SIEM & Detection Engineering)', event: 'Joined the Home Office as an Associate DevOps Engineer', tools: ['splunk', 'spl', 'gitlab'] },
  { time: '2026', source: 'Home Office', type: 'Achievement', role: 'Associate DevOps Engineer (Security, SIEM & Detection Engineering)', event: 'Built a code-managed Splunk assurance dashboard giving the engineering team one view of platform health', tools: ['splunk', 'spl', 'gitlab'] },
  { time: '2026-01', end: '2026-04', source: 'NHS England', type: 'Role', role: 'Security Engineer (SOC Automation & SOAR)', event: 'Returned to SOC Engineering, building monitoring and automation around SOC incident workflows', tools: ['sentinel', 'kql', 'logicapps', 'azuremonitor', 'servicenow'] },
  { time: '2026-01', source: 'NHS England', type: 'Achievement', role: 'Security Engineer (SOC Automation & SOAR)', event: 'Root-caused and fixed a recurring production Logic App failure in SOC incident automation', tools: ['logicapps', 'sentinel'] },
  { time: '2026-01', source: 'NHS England', type: 'Achievement', role: 'Security Engineer (SOC Automation & SOAR)', event: 'Built assurance monitoring and self-healing retries for SOC incident workflows', tools: ['logicapps', 'azuremonitor', 'sentinel', 'servicenow'] },
  { time: '2025-11', source: 'Training', type: 'Exercise', role: 'Exercise', event: 'Army Cyber Spartan: blue-team exercise' },
  { time: '2025-06', source: 'Training', type: 'Certification', role: 'Certification', event: 'Blue Team Level 1 (BTL1)' },
  { time: '2025-01', end: '2026-01', source: 'NHS England', type: 'Role', role: 'Threat Hunter (Detection Engineering)', event: 'Moved into Threat Hunting', tools: ['defenderxdr', 'kql', 'azure', 'sentinel'] },
  { time: '2025', source: 'NHS England', type: 'Achievement', role: 'Threat Hunter (Detection Engineering)', event: 'Turned validated hunts into repeatable detections', tools: ['defenderxdr', 'kql'] },
  { time: '2024-06', source: 'NHS England', type: 'Achievement', role: 'SIEM Engineer (SOC Engineering)', event: 'Key contributor to an NHS-wide device security project covering 2M+ endpoints, building the queries and automation behind a national dashboard for security leaders', tools: ['kql', 'logicapps', 'powerbi'] },
  { time: '2024-04', end: '2025-01', source: 'NHS England', type: 'Role', role: 'SIEM Engineer (SOC Engineering)', event: 'Moved into SOC Engineering during the move from Splunk to Microsoft Sentinel', tools: ['sentinel', 'kql', 'splunk', 'spl', 'logicapps', 'azuremonitor', 'azuredevops', 'powerbi', 'jira', 'aws'] },
  { time: '2024-04', source: 'NHS England', type: 'Achievement', role: 'SIEM Engineer (SOC Engineering)', event: 'Built Sentinel platform health monitoring, adopted as the team’s daily health check', tools: ['sentinel', 'kql', 'azuremonitor'] },
  { time: '2024-04', source: 'NHS England', type: 'Achievement', role: 'SIEM Engineer (SOC Engineering)', event: 'Migrated 15+ production detections from Splunk SPL to Sentinel KQL', tools: ['splunk', 'spl', 'sentinel', 'kql', 'azuredevops'] },
  { time: '2023-10', source: 'Education', type: 'Education', role: 'BSc (Hons) Cyber Security', event: 'Started degree apprenticeship, Cranfield University' },
  { time: '2023-03', end: '2024-04', source: 'NHS England', type: 'Role', role: 'SOC Analyst', event: 'Started as a SOC Analyst at NHS England. Official title throughout NHS England: Trainee Cyber Security Advisor, a rotational programme across SOC analysis, SIEM engineering, threat hunting and SOC automation', tools: ['splunk', 'sentinel', 'defenderxdr', 'servicenow', 'azure', 'entra', 'aws'] },
  { time: '2023-03', source: 'NHS England', type: 'Achievement', role: 'SOC Analyst', event: 'Cut false positives on a cloud detection by 20 to 30%, impact-tested over seven days', tools: ['aws'] },
  { time: '2023', source: 'Training', type: 'Certification', role: 'Certification', event: 'Splunk Fundamentals 1 and 2' },
];

export const proof = [
  { time: '2024', source: 'NHS England', text: 'Sentinel health monitoring adopted as the team’s daily check' },
  { time: '2024', source: 'NHS England', text: '15+ production detections migrated from SPL to KQL' },
  { time: '2026', source: 'NHS England', text: 'Recurring production Logic App failure root-caused and fixed' },
];

export const skills = [
  { group: 'SIEM', items: ['Microsoft Sentinel', 'Splunk', 'Defender XDR'] },
  { group: 'Automation', items: ['Azure Logic Apps', 'ServiceNow integration', 'Azure Monitor', 'REST APIs', 'Power BI'] },
  { group: 'As code', items: ['Git', 'GitLab CI/CD', 'GitHub Actions', 'Azure DevOps'] },
  { group: 'Query', items: ['KQL', 'SPL', 'SQL'] },
  { group: 'Cloud', items: ['Azure', 'Entra ID', 'AWS'] },
];
