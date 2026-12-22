---
title: Detection lab, detections as code
summary: Ten MITRE ATT&CK detections written as code, tested on every pull request, deployed to Microsoft Sentinel with Bicep and triaged by a SOAR playbook.
status: in-progress
type: Lab
result: 10 detections; every attack sample caught, no normal activity flagged in CI
tags: [Detection engineering, Detection as code, MITRE ATT&CK, SOAR]
skills: [Detection engineering, Detection testing, Infrastructure as code, SOAR, ATT&CK mapping]
query:
  lang: kql
  code: |
    // DL-0001, T1003.001: something reading LSASS memory
    LabWinEvent_CL
    | where EventID == 10
    | where TargetImage endswith @"\lsass.exe"
    | extend OddLocation = not(SourceImage startswith @"C:\Windows\System32\"
        or SourceImage startswith @"C:\Windows\SysWOW64\"
        or SourceImage startswith @"C:\Program Files")
    | extend DumpCallTrace = CallTrace has_any ("dbghelp.dll", "dbgcore.dll", "comsvcs.dll")
        or CallTrace contains "UNKNOWN"
    | where OddLocation or DumpCallTrace
stack: [Microsoft Sentinel, KQL, Azure Logic Apps, GitHub Actions, Bicep, Python, Sigma]
data_sources: [Sysmon, Windows Security events, AWS CloudTrail, Entra ID sign-in logs]
attack: [T1003.001, T1059.001, T1053.005, T1547.001, T1110.003, T1136.001, T1136.002, T1021.002, T1098, T1685.002]
repo: https://github.com/MohammedAlareimi/detection-lab
date: 2026-12-22
order: 5
---

## Problem

Most of my detection work can't be shown: it lives in environments I can't screenshot or describe. I wanted a public lab that shows the same engineering discipline, using only public data, and that holds detections to the standard you'd hold code to. A rule that has never been tested against an attack, or against normal activity, is a guess.

## What I built

- **Ten detections** across Windows endpoints, AWS and Entra ID, covering credential access, execution, persistence, privilege escalation, lateral movement and defence impairment. Each one is a single file holding the query, schedule, ATT&CK mapping, entity mapping and its tests.
- **Tests that run the real query.** On every pull request, CI starts Microsoft's Kusto emulator, loads attack and normal samples cut from public datasets, and checks each detection catches exactly the expected attacks and nothing else.
- **Scheduling tests.** CI replays Sentinel's hourly schedule over the samples, so a rule that would alert twice on the same event fails the build.
- **Infrastructure as code.** One Bicep template builds the ingestion pipeline, the analytics rules, the playbook and its permissions, each role scoped as narrowly as Azure allows.
- **A SOAR playbook.** A Logic App comments on, tags and prioritises every incident the rules raise, using a managed identity with one least-privilege role.
- **A coverage map.** An ATT&CK Navigator layer generated from the detections, mapped to the current ATT&CK release (v20) and checked in CI so it can't drift.
- **Write-ups** for each detection in the Alerting and Detection Strategy format, plus a Sigma version for portability.

## How it works

Each detection is written once. From its file the lab generates the Sentinel analytics rule, and from its write-up it generates the playbook's triage note. CI fails if either is out of date, so the code, the deployed rule and the response guidance can't drift apart. Test data is rebuilt from public sources by a checked-in manifest and verified against checksums, so anyone can reproduce it.

## Results

- **Detection tests:** all ten catch every attack sample in their tests and flag no normal activity.
- **Live run:** in a Sentinel workspace, all eight Windows rules raised incidents on replayed attack data, and the playbook triaged each one within about 15 seconds.
- **The live run changed the code.** It showed logs arriving about seven minutes late, so a rule was rescheduled, and it confirmed a duplicate alert the tests had predicted, which led to the scheduling fix above.
- **Cost:** £0, with a daily ingestion cap and a budget alert.

## What I'd do next

The same detections in Splunk and Elastic, tested against the same samples, and more normal data where the current samples are small. The repo's README is honest about those limits.

Built only on public datasets. Nothing from any employer.
