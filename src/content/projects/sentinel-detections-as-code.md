---
title: Sentinel detections as code
summary: KQL and Sigma detections kept in Git, tested in CI and deployed to Microsoft Sentinel automatically.
status: in-progress
stack: [Microsoft Sentinel, KQL, Sigma, GitHub Actions, Bicep]
data_sources: [SigninLogs, AuditLogs, SecurityEvent]
date: 2027-01-05
order: 10
---

## Problem

Detections that live only in a SIEM's portal drift. Nobody can review a change before it goes live, nothing is tested, and a bad edit can silently break a rule. Mature SOCs treat detections like code: version-controlled, peer-reviewed, tested and deployed by a pipeline.

## What I'm building

A public repository and pipeline for a personal Microsoft Sentinel workspace:

- Detections written as KQL analytics rules, with Sigma versions where practical
- A schema and lint check for every rule (required metadata, ATT&CK mapping, severity, tuning notes)
- Tests that run each query against sample data and assert what it should and shouldn't match
- Deployment to Sentinel from GitHub Actions using infrastructure as code

## Status

In progress. This page will carry the design, results and repository link once the first release is published.
