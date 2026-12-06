---
title: Our AI agents draft. People decide.
description: The lead engine we built for Youngstar Lifting Services finds prospects, writes emails, follows up and briefs the team. Not one email leaves without a person approving it. Here is why, and how.
published: 2026-12-07
tags: [AI agents, Automation, n8n, Youngstar]
og: journal-agents
---

Youngstar Lifting Services hires out forklifts, cranes, HIABs, manlifts and telehandlers from its yard in Nairobi's Industrial Area. Plenty of businesses need a forklift for three days a year: a fit-out firm finishing a showroom, an importer clearing a container, an events company setting up a stage. Finding those businesses, writing to them well and following up at the right time is slow work for a small sales team. It is also exactly the kind of work an AI agent can help with, if it is built carefully.

This post describes the lead engine we built for Youngstar, and the one rule it is built around: agents draft and do the legwork, and a person decides what goes out.

## Why a person stays in the loop

It is tempting to let an agent send emails by itself. The model writes a perfectly good message most of the time, so why not let it go?

Because "most of the time" is the wrong standard for a message that goes out under a real person's name, from a real company's address, to a business that has never heard of you. One wrong claim about a past job, one email to a competitor, one message to someone who asked not to be contacted, and the damage is done to the client's reputation, not ours. Approval takes a few seconds per email. It is the cheapest insurance in the whole system.

There is a second reason. When a person reads every draft, they notice patterns: a segment that never replies, a sentence that sounds wrong, an area with better prospects than expected. The approval step is also where the team learns.

## The agents, one job each

The engine is a set of small agents rather than one large one. Each has one job, one trigger and a clear place where it stops.

**Prospect finder.** Started by hand for one Nairobi area at a time: Industrial Area, Mombasa Road and Syokimau, Embakasi, Thika Road, Ruiru and Juja, and so on. For each area it searches for seven kinds of buyer, such as construction, fit-out, installation, import and clearing, events, manufacturing and distribution. It filters out directories, listicles, landlords and other hire companies, skips any business already on the list, reads each remaining company's own website for a published phone number and email, and scores the result. It sends nothing.

**Outreach drafter.** Takes up to ten prospects with an email address and writes a short first email for each: who Youngstar is, why that kind of business might need short-term lifting equipment, and a plain way to ask for a quote. The company facts it may use, including the services and the named past jobs, are fixed in its instructions, so it cannot invent a project. Each draft is at most ninety words and ends with an opt-out line. The draft is saved against the prospect. Nothing is sent.

**Approval, in Slack.** Drafts go to the team in Slack. A person reads each one, edits it or rejects it. The sending step is a separate workflow that only picks up drafts marked approved, and it sends from the company's own mailbox with the sender's real name and signature, not from a bulk-mail service.

**Follow-up agent.** Four days after the first email, prospects still marked as emailed get one follow-up, prepared the same way and approved the same way. One, not a sequence. Anyone marked as replied or "stop" is left out.

**Reply tracker.** Logs replies and automatic replies, such as out-of-office messages, against the right lead in the CRM, so nobody chases a company that has already answered. Answering a reply is a person's job.

**Daily brief.** Posts a short summary to the team's Slack channel in the morning, afternoon and evening: follow-ups due, clients who have gone quiet, the best prospects to call. Every figure comes from a query against the CRM, not from the model's memory.

## Where the data lives

The CRM is a PostgreSQL database on Supabase that belongs to the client's project: companies, contacts, jobs, activities, tasks, outreach and an agent log, with views for today's tasks, the retention watch list and the pipeline. The agents run as n8n workflows that read from and write to it.

Two things follow from that. First, the client's data stays in the client's database. The language model sees what it needs to write one email, for one prospect, at the moment it writes it. We do not train models on client data. Second, every action leaves a record: what was found, what was drafted, who approved it and when it was sent. If anyone asks "why did we email this company?", the answer is in the log.

## Guardrails that are code, not hope

Instructions to a model are useful, but they are not a security boundary. The guardrails that matter in this system are ordinary code:

- Sending is a separate step that cannot run on an unapproved draft.
- Prospects are de-duplicated by a stable identifier before anything is written.
- Each run has a cap on how many sites it reads and how many drafts it writes, so a mistake stays small.
- Follow-ups have a hard limit of one per prospect.
- An opt-out is final: a prospect marked "stop" is excluded by the query, not by asking the model to remember.

## What we would tell another business

If you are thinking about AI agents for your own sales or support work, three things matter more than which model you use:

1. **Give each agent one job.** A finder, a drafter and a sender are easier to test, trust and switch off than one agent that does everything.
2. **Put the approval where your team already works.** Slack or WhatsApp, not a new dashboard nobody opens.
3. **Keep the data in your own database and log everything.** An agent you cannot audit is an agent you cannot trust.

We build agents like these for clients, and the same rule applies to every one: they draft, a person decides.
