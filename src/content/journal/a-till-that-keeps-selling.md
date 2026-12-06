---
title: A till that keeps selling when the internet drops
description: How DukaFlow takes sales with no signal, opens the till on a phone that is offline, and sends everything later without ever recording a sale twice.
published: 2026-12-07
tags: [DukaFlow, Offline, Point of sale]
product: dukaflow
og: journal-offline-till
---

A shop does not close because Safaricom is having a bad afternoon. The customer is at the counter with a tray of maize flour, sugar and cooking oil, and the till has to take the sale whether the phone shows four bars or none. Most cloud point-of-sale systems treat that moment as an error. In DukaFlow we treat it as a normal part of the day.

This post describes how the DukaFlow till keeps working through a dropped connection, what it does when the signal comes back, and the limits we have written down rather than hidden.

## The rule we started from

DukaFlow has one rule for money: a sale is recorded once, and everything else follows from it. Stock, payments, receipts and customer balances are all computed in the database, in one transaction, from that single record. Money is stored in whole cents. The total the cashier sees in the browser is a preview; the database works it out again and its answer is the one that counts.

That rule makes the offline problem sharper. If the sale only becomes real when the database accepts it, what happens to a sale made while the database cannot be reached?

## Sales wait on the phone, each with its own key

When the till cannot reach the server, the sale is kept in the browser's local storage on that phone, in a small queue. Each queued sale carries the idempotency key it was created with: a unique value generated at the moment the cashier pressed the button.

That key is the important part. The database function that creates a sale, `create_pos_sale`, returns the existing sale if it has already seen the key. So if the first attempt actually reached the server and only the reply was lost (a common failure on a weak mobile connection) sending it again cannot create a second sale. A double tap on "Complete sale" is harmless for the same reason.

The queue is sent oldest first, at three moments: when the page loads, when the browser reports it is back online, and every 20 seconds. It stops at the first sale that has to wait, so the order of sales is kept.

## Not every refusal is the network's fault

The hardest design decision was what to do when the server answers with a refusal. We sort the answers into two kinds:

- **Wait and try again.** A network error, a server error, a timeout, too many requests, or an expired login. None of these say anything about the sale itself, so it stays in the queue.
- **Needs attention.** Anything else the server refuses: not enough stock, a product that has been removed, an M-Pesa code that fails the checks. Retrying these forever would only hide the problem. The sale is marked "needs attention" with the server's reason, and it stops retrying until someone looks at it.

A rejected sale is shown as failed, not quietly dropped. If a cashier sold the last two loaves of bread on two phones while both were offline, the second sale will come back as needing attention, and the owner will see why.

## Opening the till with no signal at all

Keeping sales during a short drop is one problem. Starting the till in the morning when the network is already down is another. For that, DukaFlow uses two small pieces.

The first is a service worker, and we kept it deliberately narrow. It caches only the app's own static files and icons, and the `/pos` page itself, using the network first and the cached copy as a fallback. It never touches the API, the sign-in routes, the database or any other page, and it never stores a redirect, so a phone can never get stuck showing a cached login screen. If the till has never been opened on that phone with signal, the worker says exactly that instead of showing a blank page.

The second is a saved snapshot of what the cashier already sees on the till: the shop's settings, selling prices, stock levels and customer names. It is refreshed after every successful load. Costs and reports are never stored on the phone, because a cashier's phone is not the place for the owner's margins. When the phone is offline, or the sign-in check fails because of the network, the till starts from that snapshot.

Signing out removes the snapshot and the cart, but keeps unsent sales. Losing a customer's purchase because someone signed out at the end of a shift would be worse than leaving it on the phone until it can be sent.

## What it does not do yet

We keep a list of what offline selling does not cover, because a shop owner deciding whether to trust it deserves to know:

- Stock shown offline is the last known stock. The server checks it again when the sale arrives.
- A receipt number exists only once the sale has been sent. Until then the cashier has the sale, not a final receipt.
- Clearing the browser's data before sending loses the queued sales. The till warns about this.
- The till page must have been opened once with signal on that phone. Other pages, such as the dashboard and reports, still need a connection.
- At the time of writing, offline selling has been tested in the browser and in automated tests, but not yet on a real phone in a real shop through a real outage. That is the next step of the pilot.

## How it is tested

DukaFlow has 370 automated tests. The offline pieces have their own: the queue's rules for what waits and what needs attention, the snapshot's checks that it belongs to the signed-in user, and the database function's handling of a repeated key, which runs against a real Postgres engine in the test suite rather than a mock.

None of this is visible to the cashier, which is the point. The cashier taps the items, takes the money and moves on to the next customer. The queue, the keys and the snapshot are there so that the shop's records are right at the end of the day, whatever the network did in the middle of it.

You can try the till in the [DukaFlow demo shop](https://dukaflow-kappa.vercel.app/demo). It uses sample data and saves nothing.
