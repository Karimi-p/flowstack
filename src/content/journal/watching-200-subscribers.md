---
title: Watching 200 subscribers on MikroTik without drowning in alerts
description: Micro-NOC turns a small ISP's routers and subscribers into one screen and one alert per problem. How de-duplication, grouping and a simulator keep the noise down.
published: 2026-12-07
tags: [Micro-NOC, Networks, MikroTik, Monitoring]
product: micro-noc
og: journal-micro-noc
---

Anyone who has worked a NOC desk knows the sound of a monitoring system that cannot tell one problem from forty. A sector radio fails, every subscriber behind it drops, and the phone buzzes forty times in a minute. By the time you have scrolled past the alerts, the customers are already calling.

Micro-NOC is our monitoring tool for small ISPs and WISPs that run MikroTik: a few core and POP routers, a few hundred PPPoE, hotspot and DHCP subscribers, and a team that wants one screen and one message when something breaks. It is still in development. This post is about the part we care about most: alerting on the problem, not on every symptom of it.

## What it watches

A poller connects to each router over the RouterOS API (API-SSL on port 8729) with a read-only account, limited to the monitoring server's address. It reads interfaces and byte counters, PPPoE and hotspot sessions, DHCP leases, queues, CPU, memory, uptime and temperature. It never writes to a router, so it never needs more than read access.

It also pings every connected client, with a limit on how many pings run at once so 500 clients do not flood the network. From all of that, a set of small rules looks for trouble: a client that was connected and has gone missing, a client whose latency, jitter or loss is over threshold for several checks in a row, an interface over a share of its capacity for several minutes, a router running hot or not answering, and a session that keeps dropping and reconnecting.

The rules are pure functions: data in, findings out, no database and no network. That makes them easy to test, and most of Micro-NOC's 125 tests are about exactly these decisions.

## One incident per problem

Each finding carries a de-duplication key, such as "client offline, client 42". While the condition lasts, the same incident is updated rather than a new one being opened. After two clean polls it resolves itself. If the same problem comes back within ten minutes, the old incident is re-opened instead of paging the team again with a new one. A link that flaps for half an hour is one incident with a history, not thirty.

There is one subtle rule here that comes straight from NOC work. If a router cannot be polled, its client rules were not evaluated on that cycle, so incidents for those clients stay as they are. They do not resolve because the system could not see them. Treating "no data" as "no problem" is how monitoring tools close incidents during an outage.

## Grouping that matches how outages happen

Two rules exist purely to cut noise.

**Many clients down on one router become one incident.** When at least eight clients, and at least a quarter of a router's clients, go offline together, the individual findings fold into a single critical incident with a summary such as "31 of 52 clients offline on likii-pop", and the names attached. The same happens for slow clients, at warning level. When a sector radio dies, forty separate pages help nobody.

**Slow clients behind a full uplink belong to the congestion incident.** If an uplink is over its threshold, every subscriber behind it will look slow. Micro-NOC drops those per-client slow findings and lists them on the congestion incident instead. The team gets one message about the cause, with the affected clients inside it.

Congestion itself needs to know what "full" means, so each uplink and radio has a capacity set by an engineer, using the contracted transit rate or the real radio throughput rather than the port speed. A gap in the data breaks a run of high readings, so missing samples can never create an alert.

## Alerts that respect the people receiving them

Alerts go to Telegram, email and a signed webhook that a WhatsApp gateway or an n8n flow can pick up. Each channel joins at a chosen escalation level: Telegram to the NOC group straight away, for example, and email to the NOC lead only if nobody has acknowledged the incident after a set time. Quiet hours let only critical alerts through at night.

## A fake network to practise on

Nobody should have to wait for a real outage to see how a monitoring tool behaves. Micro-NOC has a simulator mode: five routers around Nanyuki, Timau, Naro Moru and Likii with about 200 subscribers, a daily traffic curve, and random faults. Clients drop off, links slow down, the Likii uplink fills up, the Timau router overheats. Within a few minutes of starting it, the incidents appear.

Everything from the simulator is synthetic, and the dashboard labels simulated routers on every screen so nobody mistakes demo data for a real network. The screenshots on our site are taken from it.

## Security, because it holds router passwords

A monitoring tool holds the keys to the network, so it is built accordingly. Router passwords are encrypted at rest and can be rotated. User passwords are hashed with Argon2id; API tokens are stored only as hashes and shown once. Every form carries a CSRF token, logins are throttled, the Content Security Policy allows no inline scripts and no third-party assets, and the app refuses to start in production with the default secret key.

## Where it stands

Micro-NOC is in development, with 125 automated tests and 89% coverage, a Docker Compose setup and a CI pipeline. The next step is running it against real routers on a real network for long enough to tune the default thresholds. If you run a small ISP on MikroTik and would like to try it, we would like to hear from you.
