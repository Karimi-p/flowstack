---
title: Wiring KRA eTIMS before approval
description: We built DukaFlow's eTIMS integration from KRA's OSCU specification before having sandbox access. Here is how we kept it from blocking a sale, sending twice, or claiming more than it can.
published: 2026-12-07
tags: [DukaFlow, eTIMS, KRA, Integration]
product: dukaflow
og: journal-etims
---

Every shop owner in Kenya who sells to the public eventually asks the same question about a till: will it do eTIMS? For DukaFlow the honest answer today is "the integration is written, and it is switched off". This post explains what we built, how it behaves, and why every DukaFlow receipt still says it is not a tax invoice.

## Where we started

KRA publishes the specification for the Online Sales Control Unit (OSCU), the route by which a system like DukaFlow sends each invoice to KRA to be signed. We wrote the integration from the OSCU Specification Document v2.0, before we had credentials for KRA's sandbox.

That order of work has a consequence we did not want to blur: the integration has been tested only against recorded, synthetic responses shaped like the ones in the specification. It has never been run against KRA's sandbox or production. So it is off by default, and DukaFlow is not KRA-certified. The rest of this post is about how to build something that is ready for approval without pretending to have it.

## Rule one: never block a sale

A shop cannot stop selling because a government server is slow. So the sale and the tax invoice are separate events.

When a shop has eTIMS switched on, completing a sale writes the sale exactly as before and, in the same database transaction, queues an invoice in an outbox. The till then makes one bounded attempt to have KRA sign it straight away, so the receipt can show the signature at once. That attempt is capped at seven seconds, so a serverless function is never cut off mid-request. If KRA has not answered by then, the invoice stays in the outbox for a background worker. The sale, and the response the cashier sees, are never affected by what happens to the invoice.

## Rule two: never send the same invoice twice by accident

This is the part that takes the most care. An invoice sent to KRA has a number, and KRA's records are the record. Sending a second copy because a reply went missing could create a mess that no one can clean up from our side.

So the outbox is built around three ideas:

- **Frozen payloads.** The request body is built once, when the invoice is queued, and stored. Every attempt sends exactly that body, byte for byte, with the same invoice number.
- **Retry only when KRA provably did not record it.** If we could not connect, or KRA answered "try later", the invoice is retried with backoff.
- **Reconcile instead of resending.** A timeout, a server error or KRA's "overlapped data" answer means the outcome is unknown. Those invoices go to reconciliation, where the question is "does KRA have this invoice?", and they are never re-sent blindly. Whether reconciliation can safely resend automatically depends on how KRA answers a repeated invoice number, which is one of the questions we will settle in the sandbox.

Voiding a sale whose invoice exists queues a credit note that refers to the original invoice number. A rejected invoice is never "fixed" by editing it; the sale stays as recorded, with KRA's reason stored next to it.

## Rule three: receipts tell the truth

The receipt is where an integration like this can mislead people, so the wording is decided by who signed the invoice, not by whether the feature is on:

- eTIMS off (the default): **INTERNAL SALES RECEIPT**, not a KRA tax invoice.
- Signed by KRA's sandbox: **KRA SANDBOX TEST, NOT A TAX INVOICE**.
- Signed by KRA production: **TAX INVOICE**, with the signature block and QR code.

The configuration refuses to run against production without a recorded KRA approval reference. The landing page, terms and pricing page say receipts are not tax invoices, and our go-live checklist lists exactly which pages change, and what they may say, after approval. "KRA-certified" is not on that list unless KRA certifies DukaFlow itself.

## Keeping secrets where they belong

Each shop's eTIMS device has a communication key. It is stored encrypted in the database and is never returned by the admin API or written to logs. Credentials for KRA live only in server environment variables. A shop only takes part once it has an active device record, which only the server can create after a successful device initialisation.

## The open questions, written down

The specification leaves some things for the sandbox to answer, and we would rather list them than guess. Our checklist has eleven, including:

- whether the taxpayer PIN, branch and key are expected in the request body, the headers, or both;
- whether KRA answers "overlapped data" to a repeated invoice number, which decides how reconciliation works;
- a field-name difference between the specification's table and its sample;
- how KRA rounds VAT, per line or per invoice, compared with DukaFlow's per-line figures;
- the receipt layout rules we do not meet yet, such as the KRA logo, COPY on reprints and X and Z reports.

None of these is answered by reading harder. They are answered by running the sandbox, recording real responses (with identifiers removed) and updating the tests to match.

## What this cost and what it bought

The eTIMS work added an outbox, a worker, an admin endpoint, a database migration with triggers that only act for shops with an active device, and three test files covering the request mapping against the specification's field lists, every result code, transport failures, the outbox's retry and reconciliation rules, and the database behaviour. Those sit inside DukaFlow's 370 automated tests.

What it bought is a clear next step. When sandbox credentials arrive, the work is to run a checklist, not to start a project. Until KRA approves it, the integration stays off and the receipts keep saying so.
