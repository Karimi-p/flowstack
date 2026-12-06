---
title: 'Booking a tractor by WhatsApp: designing for Laikipia'
description: Two products for Nanyuki and Laikipia, a machinery hire marketplace and a fundi booking site, and the design decisions behind them, from cheap phones to honest demo data.
published: 2026-12-07
tags: [Nanyuki Machinery, Nanyuki Fundi, Design, Mobile]
product: nanyuki-machinery
og: journal-laikipia
---

Around Nanyuki, Timau and Naro Moru, machines follow the seasons. A combine harvester is fought over in August and parked in March. A tractor ploughs for three weeks after the long rains and then waits. Meanwhile a smallholder in Kalalu who needs ten acres harrowed, or a contractor in Matanya who needs a backhoe for one trench, finds a machine by asking around, phoning a cousin's friend, and hoping the price quoted on the phone is the price paid on the day.

We are building two products for this part of Kenya. Nanyuki Machinery is a hire marketplace for farm and construction equipment. Nanyuki Fundi is a booking site for checked fundis: TV mounting, plumbing, electrical work and internet setup. Both are in development. They look different, but the same handful of decisions shaped both.

## Start with the phone people actually have

The person booking a tractor is often standing in a field with a low-cost Android phone and a patchy data connection. So both products render pages on the server and ship very little JavaScript. In Nanyuki Machinery, most actions are plain HTML forms and links that work before, or without, JavaScript; the only interactive parts are the booking and listing forms, which show a live price estimate. Nanyuki Fundi uses the phone's own font for body text, loads one font file for headings, and shrinks photos on the phone before they are uploaded.

The small things matter as much. Inputs use text at 16 pixels or larger so Android does not zoom the page when a field is tapped. Tap targets are large. The main button sits within reach of a thumb. Both products have automated browser tests that fail if a page scrolls sideways at common phone and laptop widths.

## Meet people where they already talk: WhatsApp

People in Nanyuki already run their small business dealings on WhatsApp. Asking a customer to create an account or install an app to book a plumber loses most of them before they start.

So Nanyuki Fundi has no customer accounts at all. The request form asks for the service, the area, a landmark and a short description, then builds the WhatsApp message for the customer, complete with a job reference, and opens it in their own WhatsApp. They press send. A person at the business confirms the booking in that chat.

Behind the form, each request is also written to a Google Sheet through a small script that refuses any request without a shared secret. A sheet sounds modest, and it is chosen on purpose: it costs nothing, anyone on the team can read it, and it can be edited from a phone. Jobs are assigned to fundis by hand from a passphrase-protected ops page, because at this stage matching by hand is how we learn which jobs come in, from which areas, at what prices. If the sheet is not connected, the WhatsApp message still carries the whole request, so nothing is lost. If neither is set up, the form says so instead of pretending it worked.

Nanyuki Machinery has accounts, because owners need calendars and hirers need a booking history, but WhatsApp is still there: each booking page has a click-to-chat button to the other party.

## Landmarks, not street addresses

Few farms around Nanyuki have a street address anyone would use. Directions sound like "Timau, past the cattle dip, second gate on the left". So both booking forms ask for the nearest town and a landmark, and Nanyuki Machinery lets the hirer drop a GPS pin from the phone. The transport cost is worked out from the machine's base to the site town or the pin.

## The whole price before the request

The second most common complaint about hiring machinery, after finding it at all, is the price changing on the day. Transport is usually the surprise: moving an excavator on a low-bed can cost more than a day of digging.

In Nanyuki Machinery, the price is calculated before the request is sent: hire by the day, hour or acre, the operator fee, and transport (a fixed charge plus a rate per kilometre). The hirer sees the total and the deposit on the form. The server works the price out again with the same function when the request arrives and stores it with the booking, and a database trigger stops the agreed terms changing afterwards.

## Deposits, but not before they are real

A deposit protects the owner from driving a machine 40 kilometres for a hirer who does not show. In Nanyuki Machinery it is 30% of the total, asked for only after the owner accepts the request, and paid by M-Pesa STK Push.

Taking real M-Pesa payments needs a go-live approved Safaricom Daraja app and a paybill or till, and we do not have those yet for this product. So M-Pesa runs in mock mode by default: no network calls, the deposit is marked paid with a receipt that starts with "MOCK", and the page says so. A sandbox mode talks to Safaricom's test system. Production M-Pesa is deliberately not wired up until it can be done properly, with a public callback that is verified and idempotent.

## Demo data that never pretends

Both products can be tried without any accounts or keys. Nanyuki Machinery runs in demo mode with an in-memory set of made-up owners, machines and bookings, and a banner on every page says: every machine, owner and booking on this site is made up for demonstration, and nothing here can be hired. Every demo person is labelled as demo, and every demo machine carries a "Demo" badge. Machine listings use drawn illustrations, captioned as illustrations, until owners upload real photos.

Nanyuki Fundi takes the same line further. Its trust policy is stated plainly: an ID check, a reference check and a trial job before a fundi is listed as verified. There are no ratings, testimonials, job counts or partner logos on the site, because there is nothing real to show yet, and invented ones would undo the whole point. Prices are shown as "on request" until the business fills them in, and as estimates after that.

It is tempting, when launching anything, to make it look busier than it is. For a service whose whole value is trust, that would be the one unforgivable design decision.

## Kiswahili as a first language, not a translation

The key public screens of both products work in Kiswahili and in English, switched with one button. In Nanyuki Fundi every public page is in both; in Nanyuki Machinery the home page, search, machine page, booking form and statuses are. A native speaker still needs to check the wording before launch, and that is on the list.

## Where they stand

Nanyuki Machinery has 35 unit tests and 9 browser tests, including one that walks a booking from request through acceptance, a mock M-Pesa deposit, arrival on site and completion to a rating. Nanyuki Fundi has 62 unit tests and 13 browser tests. Before either goes live, they need real owners and fundis onboarded and checked, real photos, and for Nanyuki Machinery, a live M-Pesa setup and an SMS provider. When they launch, they will launch with what is real, and nothing else.
