---
title: Army Cyber Spartan 2025, blue team
summary: Five days as a blue-team analyst on an NHS England team, defending a simulated organisation against a live red team.
status: completed
type: Exercise
result: Raised 9 of the team's 12 incident reports; repeat response cut from 12 to 2 minutes
tags: [Incident response, Blue team, Detection, Threat intel sharing]
skills: [Incident response, Detection, Incident reporting, Threat-intel sharing]
stack: [Elastic SIEM, MISP, MITRE ATT&CK]
date: 2025-11-28
order: 20
---

## The exercise

[Army Cyber Spartan](https://royalsignals.org/royal-signals/editorial/exercise-army-cyber-spartan) is one of the British Army's largest hands-on cyber exercises, run by 13 Signal Regiment. Recent editions have brought together [military, police and NHS teams](https://royalsignals.org/royal-signals/editorial/13-signal-regiment-leads-major-cyber-defence-test-with-military-police-and-nhs). In November 2025 I took part as a blue-team analyst on an NHS England team: five days defending a simulated organisation against a live red team, while keeping its services running for users.

## What I did

- **Built visibility first.** On day one I helped set up audit logging and detection rules in the SIEM, and checked the logs were actually arriving. You can't respond to what you can't see.
- **Investigated and reported incidents.** I triaged alerts and user reports, and wrote up each confirmed incident: what happened, why it mattered, how it was detected and what we did. The team lead used those reports in his daily updates.
- **Shared what we found.** Attacker indicators went onto the exercise's threat-intelligence platform so other teams could use them.
- **Hardened without breaking things.** Once we could act, I helped lock down the most sensitive systems while keeping users working, for example keeping webmail available while email was hardened.

## Results

- **Incident reports:** I raised 9 of the team's 12.
- **Repeat response:** the second time an attack technique appeared, we contained it in 2 minutes instead of 12.

## What I took from it

Detection only matters if you know what normal looks like, and a clear incident report is as important as the detection itself. The biggest gain came from the second time an attack appeared: having already worked it out once, I knew exactly what to look for. That's the case for turning every investigation into a repeatable detection.

All systems, users and attackers in the exercise were simulated.
