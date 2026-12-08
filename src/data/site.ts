import type { ImageMetadata } from 'astro';

import dukaTill from '../assets/screens/dukaflow-till.png';
import dukaToday from '../assets/screens/dukaflow-today.png';
import dukaReceipt from '../assets/screens/dukaflow-receipt.png';
import dukaReceiptCrop from '../assets/screens/dukaflow-receipt-crop.png';
import nocOverview from '../assets/screens/micronoc-overview.png';
import nocIncidents from '../assets/screens/micronoc-incidents.png';
import nocIncident from '../assets/screens/micronoc-incident.png';
import nocRouter from '../assets/screens/micronoc-router.png';
import nocAttention from '../assets/screens/micronoc-attention-crop.png';
import nmsHome from '../assets/screens/nms-home.png';
import nmsBooking from '../assets/screens/nms-booking.png';
import nmsOwner from '../assets/screens/nms-owner.png';
import nmsSearch from '../assets/screens/nms-search.png';
import nmsPrice from '../assets/screens/nms-price-crop.png';
import fundiHome from '../assets/screens/fundi-home.png';
import fundiHomeSw from '../assets/screens/fundi-home-sw.png';
import fundiBook from '../assets/screens/fundi-book.png';

export const company = {
  name: 'Karlion',
  legalName: 'Karlion',
  tagline: 'Software, AI agents and networks for Kenyan businesses.',
  description:
    'Karlion is a software engineering company in Nairobi, Kenya. We build business software, AI agents that work under human approval, and network monitoring for shops, landlords, ISPs and contractors.',
  founder: 'Karimi Waithaka',
  email: 'karimipeter350@gmail.com',
  phoneDisplay: '+254 769 234 247',
  phoneE164: '+254769234247',
  whatsapp: 'https://wa.me/254769234247',
  locality: 'Nairobi',
  region: 'Nairobi County',
  country: 'KE',
  countryName: 'Kenya',
  // Nairobi city centre.
  coordinates: { lat: -1.2864, lng: 36.8172, label: '1°17′S 36°49′E' },
};

/** A real screenshot (an imported image) or a drawn illustration (a public path). */
export type Shot =
  | { kind: 'screenshot'; image: ImageMetadata; alt: string; caption: string }
  | { kind: 'illustration'; src: string; width: number; height: number; alt: string; caption: string };

export type ProductStatus = 'live' | 'development';

export interface Product {
  slug: string;
  name: string;
  status: ProductStatus;
  statusNote?: string;
  summary: string;
  audience: string;
  intro: string;
  features: { title: string; body: string }[];
  engineering: string[];
  demo?: string;
  host: string;
  shots: Shot[];
}

export const products: Product[] = [
  {
    slug: 'dukaflow',
    name: 'DukaFlow',
    status: 'live',
    statusNote: 'In use at one pilot shop. Not KRA-certified: eTIMS is built and switched off until KRA approves it.',
    summary: 'Sales, stock, customers, receipts and invoicing for Kenyan shops, with a till that keeps selling offline.',
    audience: 'Shops, hardware stores, agrovets and wholesalers',
    intro:
      'DukaFlow runs the counter and the back office of a shop from one place. A sale is recorded once, and stock, payments, receipts and customer balances follow from it. When the signal drops, the till keeps taking sales and sends them when the connection returns.',
    features: [
      {
        title: 'A till that works through a dropped connection',
        body: 'Sales made without signal wait on the phone with a duplicate-protection key and are sent oldest first when the connection returns. The till opens with no signal once it has been opened with signal on that phone.',
      },
      {
        title: 'Stock and money worked out in the database',
        body: 'Totals, VAT, stock and payments are computed in one database transaction. Money is stored in whole cents, never as floating point.',
      },
      {
        title: 'Credit, M-Pesa and cash',
        body: 'Sell on credit, record part payments and see who owes what. The morning briefing drafts debt reminders in English or Kiswahili that the owner sends from their own WhatsApp.',
      },
      {
        title: 'Cashier PINs and cash drawer shifts',
        body: 'Cashiers sign in with a phone number and PIN. Shifts open with a float and close with a blind count against expected cash.',
      },
      {
        title: 'Elsie, the shop assistant',
        body: 'Ask about sales and stock in plain language. Anything Elsie proposes to change needs the owner to confirm it.',
      },
      {
        title: 'KRA eTIMS, honestly labelled',
        body: 'An OSCU integration is written and tested against synthetic fixtures. It is off by default and has not been run against KRA. Every receipt says it isn’t a tax invoice until KRA production signs one.',
      },
    ],
    engineering: [
      '370 automated tests across 47 files, including SQL tests against a real Postgres engine',
      'Row level security on every shop record',
      'Idempotent sale creation: a double tap or a resend returns the first sale',
    ],
    demo: 'https://dukaflow-kappa.vercel.app',
    host: 'dukaflow-kappa.vercel.app/demo',
    shots: [
      {
        kind: 'screenshot',
        image: dukaTill,
        alt: 'DukaFlow demo till: a product list on the left, and a sale of maize flour, sugar, cooking oil and tea leaves totalling KSh 1,135 with M-Pesa selected.',
        caption: 'The till in the public demo shop. Sample data, nothing saved.',
      },
      {
        kind: 'screenshot',
        image: dukaToday,
        alt: 'DukaFlow demo "Shop today" view: sales, money collected, customers who owe and items running low.',
        caption: 'Shop today: what was sold, what was collected, who owes and what is running low.',
      },
      {
        kind: 'screenshot',
        image: dukaReceipt,
        alt: 'A DukaFlow demo receipt marked "Internal sales receipt, not a KRA tax invoice".',
        caption: 'Receipts say plainly that they are not tax invoices.',
      },
    ],
  },
  {
    slug: 'rentflow',
    name: 'RentFlow',
    status: 'live',
    summary: 'Rental property management for landlords, tenants and caretakers, with M-Pesa rent records.',
    audience: 'Landlords, property managers and caretakers',
    intro:
      'RentFlow keeps properties, units, tenants, invoices and rent in one record that the landlord, the caretaker and the tenant each see from their own side. Tenants open a portal on their phone to see invoices and their balance.',
    features: [
      {
        title: 'Invoices and payments',
        body: 'Raise invoices one at a time or for every tenant at once. Recording a payment with its M-Pesa code marks the linked invoice paid.',
      },
      {
        title: 'One view per role',
        body: 'Landlords see the whole portfolio, caretakers see the buildings they look after, tenants see their own invoices and receipts.',
      },
      {
        title: 'Units and tenancies',
        body: 'Track which units are let, who is in them, move-ins, move-outs and late fees after a grace period.',
      },
      {
        title: 'Shee, the RentFlow assistant',
        body: 'Answers landlord and tenant questions about using RentFlow, and a tenant’s questions about their own unit and rent.',
      },
    ],
    engineering: ['Supabase with row level security per role', 'Rate-limited assistant that reads, never writes'],
    demo: 'https://rentflow-ten.vercel.app',
    host: 'rentflow-ten.vercel.app',
    shots: [
      {
        kind: 'illustration',
        src: '/screens/rentflow.svg',
        width: 1200,
        height: 760,
        alt: 'Illustration of the RentFlow landlord view listing units, tenants and rent status.',
        caption: 'Illustration, not a screenshot. The names and figures are made up.',
      },
    ],
  },
  {
    slug: 'ascendx',
    name: 'AscendX',
    status: 'live',
    summary: 'Adventure and cycling trip booking across Kenya.',
    audience: 'Adventure and cycling operators, and the riders who book with them',
    intro:
      'AscendX lists guided adventure and cycling trips across Kenya and lets riders book a place on them. Operators publish trips; riders choose a date and reserve.',
    features: [
      { title: 'Trips across Kenya', body: 'Browse adventure and cycling trips by route and date.' },
      { title: 'Booking in a few steps', body: 'Pick a trip, choose a date and reserve a place.' },
    ],
    engineering: ['Next.js and Supabase'],
    demo: 'https://ascend-x-three.vercel.app',
    host: 'ascend-x-three.vercel.app',
    shots: [
      {
        kind: 'illustration',
        src: '/screens/ascendx.svg',
        width: 1200,
        height: 760,
        alt: 'Illustration of the AscendX trip listing with a route card and a booking button.',
        caption: 'Illustration, not a screenshot. The trips shown are made up.',
      },
    ],
  },
  {
    slug: 'micro-noc',
    name: 'Micro-NOC',
    status: 'development',
    summary: 'MikroTik network monitoring for small ISPs: one screen, and one alert per problem.',
    audience: 'Small and regional internet service providers and WISPs running RouterOS',
    intro:
      'Micro-NOC polls MikroTik routers with a read-only account, pings every connected subscriber, and turns what it finds into incidents a NOC desk can work through. It comes out of daily NOC work: knowing which link went down, when, and who is affected, before customers start calling.',
    features: [
      {
        title: 'One incident per problem',
        body: 'Findings are de-duplicated, resolve themselves after clean polls and re-open instead of paging again if the problem returns within minutes.',
      },
      {
        title: 'Grouping that matches how outages happen',
        body: 'Many clients dropping on one router become one critical incident. Clients that are slow because their uplink is full are folded into the congestion incident.',
      },
      {
        title: 'Alerts with quiet hours and escalation',
        body: 'Telegram, email and a signed webhook. Unacknowledged incidents escalate a level every few minutes; at night only critical alerts get through.',
      },
      {
        title: 'Simulator mode',
        body: 'A built-in fleet of five routers and about 200 subscribers around Nanyuki, with a daily traffic curve and random faults, labelled as simulated everywhere.',
      },
    ],
    engineering: [
      '125 automated tests, 89% line and branch coverage',
      'Router passwords encrypted at rest; user passwords hashed with Argon2id',
      'Strict Content Security Policy, CSRF tokens on every form',
    ],
    host: 'micro-noc, simulator mode',
    shots: [
      {
        kind: 'screenshot',
        image: nocOverview,
        alt: 'Micro-NOC network overview in simulator mode: five routers answering, 198 of 202 clients online, and an incident list with one critical congestion alert.',
        caption: 'Network overview running against the built-in simulator. Routers and subscribers are synthetic.',
      },
      {
        kind: 'screenshot',
        image: nocIncidents,
        alt: 'Micro-NOC incident list with filters, severity markers and acknowledge buttons.',
        caption: 'Incidents: one per problem, with severity, router and how long it has lasted.',
      },
      {
        kind: 'screenshot',
        image: nocRouter,
        alt: 'Micro-NOC router page for likii-pop with CPU, memory and temperature graphs and interface utilisation.',
        caption: 'A router page: health over time, and interface utilisation against the capacity you set.',
      },
      {
        kind: 'screenshot',
        image: nocIncident,
        alt: 'A Micro-NOC incident page with a timeline, a note box, and acknowledge and resolve buttons.',
        caption: 'An incident: timeline, notes and who did what.',
      },
    ],
  },
  {
    slug: 'nanyuki-machinery',
    name: 'Nanyuki Machinery',
    status: 'development',
    summary: 'Farm and construction machinery hire for Nanyuki and Laikipia, with the full price shown before you book.',
    audience: 'Farmers, contractors and machine owners in Laikipia',
    intro:
      'Nanyuki Machinery connects people who need a tractor, a combine or a backhoe for a few days with owners whose machines would otherwise sit idle between seasons. Hirers see the full price, transport included, before they send a request.',
    features: [
      {
        title: 'Search against real calendars',
        body: 'Search by machine, town and dates. Machines that are booked or blocked on those dates are left out.',
      },
      {
        title: 'The whole price up front',
        body: 'Hire, operator and transport to the site are worked out before the request is sent, saved with the booking, and locked by a database trigger.',
      },
      {
        title: 'Trust both ways',
        body: 'Owners are verified by an admin. A 30% M-Pesa deposit is asked for only after the owner accepts. Ratings only after a completed hire.',
      },
      {
        title: 'Kiswahili and English',
        body: 'The public screens switch language, and forms work without JavaScript on low-cost phones.',
      },
    ],
    engineering: [
      '35 unit tests and 9 browser tests, including a full booking from request to rating',
      'Same business rules and tests for the demo store and the Supabase store',
      'M-Pesa deposits run in mock mode until a go-live Daraja app exists',
    ],
    host: 'nanyuki-machinery, demo mode',
    shots: [
      {
        kind: 'screenshot',
        image: nmsBooking,
        alt: 'Nanyuki Machinery demo booking K8X3N1 for a 10-tonne tipper: dates, site, job, the agreed price with deposit and balance, and a progress timeline.',
        caption: 'A booking in demo mode: agreed price, mock M-Pesa deposit and progress. Every name is labelled demo.',
      },
      {
        kind: 'screenshot',
        image: nmsHome,
        alt: 'Nanyuki Machinery home page with a demo data banner and a search form for machine, site and dates.',
        caption: 'The home page, with the demo data banner shown on every screen.',
      },
      {
        kind: 'screenshot',
        image: nmsOwner,
        alt: 'Nanyuki Machinery owner dashboard for a demo owner: requests waiting, active hires and earnings.',
        caption: 'The owner’s dashboard.',
      },
      {
        kind: 'screenshot',
        image: nmsSearch,
        alt: 'Nanyuki Machinery search results listing demo machines with day, hour and acre rates in KES.',
        caption: 'Search results with rates per day, hour or acre.',
      },
    ],
  },
  {
    slug: 'nanyuki-fundi',
    name: 'Nanyuki Fundi',
    status: 'development',
    summary: 'Request a checked fundi in Nanyuki for TV mounting, plumbing, electrical work or internet setup.',
    audience: 'Households and small businesses in Nanyuki',
    intro:
      'A mobile-first site where people in Nanyuki request a verified fundi. A request opens a ready-to-send WhatsApp message to the business and is logged in a Google Sheet, and jobs are assigned by hand from a small passphrase-protected ops page.',
    features: [
      {
        title: 'Booking by WhatsApp',
        body: 'The form builds the message and a job reference; the customer presses send in their own WhatsApp.',
      },
      {
        title: 'A sheet as the back office',
        body: 'Jobs land in a Google Sheet through a script that refuses any request without the shared secret.',
      },
      {
        title: 'Works when parts are missing',
        body: 'If the sheet isn’t connected, the WhatsApp message still carries the whole request. If neither is set, the form says so instead of pretending.',
      },
      {
        title: 'Kiswahili and English',
        body: 'Every public page in both languages, with prices shown as estimates.',
      },
    ],
    engineering: ['62 unit tests and 13 browser tests', 'No horizontal overflow tested at 320, 360, 390, 768 and 1280 px'],
    host: 'nanyuki-fundi, local build',
    shots: [
      {
        kind: 'screenshot',
        image: fundiHome,
        alt: 'Nanyuki Fundi home page: "Verified fundis for your home in Nanyuki" and a list of four services with "Price on request".',
        caption: 'The home page. Prices stay "on request" until the business fills them in.',
      },
      {
        kind: 'screenshot',
        image: fundiHomeSw,
        alt: 'The Nanyuki Fundi home page in Kiswahili.',
        caption: 'The same page in Kiswahili.',
      },
      {
        kind: 'screenshot',
        image: fundiBook,
        alt: 'Nanyuki Fundi request form: service, area, landmark, preferred date and time, and job description.',
        caption: 'The request form. Landmarks, not street addresses.',
      },
    ],
  },
];

export const closeUps = {
  receipt: { image: dukaReceiptCrop, alt: 'Close-up of a DukaFlow demo receipt headed "Internal sales receipt, not a KRA tax invoice".' },
  attention: { image: nocAttention, alt: 'Close-up of the Micro-NOC "Needs attention" panel listing a critical congestion incident and client warnings.' },
  price: { image: nmsPrice, alt: 'Close-up of a Nanyuki Machinery agreed price: hire, transport, total, M-Pesa deposit and balance due.' },
};

export const services = [
  {
    slug: 'software',
    title: 'Business software and web apps',
    body: 'Systems built around how your business already works: stock, bookings, rentals, field jobs, approvals. We start from your paper forms and spreadsheets, not from a template.',
    includes: ['Point of sale, inventory and invoicing', 'Customer records and CRMs', 'M-Pesa payment records', 'Staff roles and permissions'],
  },
  {
    slug: 'agents',
    title: 'AI agents and automation',
    body: 'Agents that find leads, draft replies, chase follow-ups and write the morning report. They prepare the work; a person approves anything that goes out.',
    includes: ['Lead capture and follow-up', 'Customer support drafting', 'Daily reports from your own data', 'Document processing'],
  },
  {
    slug: 'networks',
    title: 'Network and NOC services',
    body: 'MikroTik configuration, monitoring and troubleshooting from an engineer who works a network operations desk every day.',
    includes: ['MikroTik routing and firewall', 'Link and device monitoring', 'Outage response', 'Network documentation'],
  },
  {
    slug: 'care',
    title: 'Care plans: monitoring, backups and support',
    body: 'Once a system is live, someone has to keep it running: paying for hosting, watching for failures, backing up data, applying security fixes and making small changes. A care plan makes that one predictable monthly fee instead of surprise bills.',
    includes: ['Running costs listed openly and managed for you', 'Monitoring and failure alerts', 'Nightly and weekly off-site backups', 'Fixes and small changes each month'],
  },
  {
    slug: 'websites',
    title: 'Websites for businesses',
    body: 'Fast, plain-spoken websites that tell customers what you do and make it easy to call, WhatsApp or ask for a quote. Built to load well on a phone over a mobile connection.',
    includes: ['Design and copy', 'Quote forms wired to your CRM', 'Search engine basics', 'Hosting set-up'],
  },
];

export interface Agent {
  slug: string;
  name: string;
  where: string;
  job: string;
  trigger: string;
  touches: string[];
  approval: string;
  guardrails: string[];
  runs: string;
}

export const agents: Agent[] = [
  {
    slug: 'prospect-finder',
    name: 'Prospect finder',
    where: 'Youngstar Lifting Services',
    job: 'Finds businesses in one Nairobi area at a time that may need short-term forklift or crane hire: builders, fit-out firms, importers, event companies, manufacturers and distributors. It reads their public websites for a business phone and email, and scores each one.',
    trigger: 'Started by a person for one area, such as Industrial Area or Mombasa Road and Syokimau.',
    touches: ['Web search', 'The prospect’s own home and contact pages', 'The prospects table'],
    approval: 'It sends nothing. A person reads the list before any prospect is contacted.',
    guardrails: [
      'Skips directories, listicles, landlords and other hire companies',
      'Never adds a business that’s already on the list',
      'A cap on how many sites it reads per run',
      'Collects only contact details the business publishes itself',
    ],
    runs: 'n8n workflow',
  },
  {
    slug: 'outreach-drafter',
    name: 'Outreach drafter',
    where: 'Youngstar Lifting Services',
    job: 'Writes a short, personal first email for each prospect that has an email address, based on what the business does and where it is.',
    trigger: 'Run by a person, ten prospects at a time.',
    touches: ['The prospects table', 'A language model'],
    approval: 'Drafts are saved against the prospect. Nothing sends until a person approves it in Slack.',
    guardrails: [
      'The company facts it may use are fixed in its instructions, so it can’t invent past jobs',
      'Ninety words at most, with an opt-out line',
      'Sending is a separate step that only picks up approved drafts',
    ],
    runs: 'n8n workflow, approvals in Slack',
  },
  {
    slug: 'follow-up',
    name: 'Follow-up agent',
    where: 'Youngstar Lifting Services',
    job: 'Prepares one follow-up for prospects who have not answered four days after the first email.',
    trigger: 'Run by a person; picks prospects still marked as emailed after four days.',
    touches: ['The prospects table', 'The company mailbox, to send once approved'],
    approval: 'Same as the first email: a person approves before anything is sent.',
    guardrails: [
      'One follow-up per prospect, never a sequence',
      'Anyone marked replied or stop is left out',
      'Test records are skipped',
    ],
    runs: 'n8n workflow',
  },
  {
    slug: 'reply-tracker',
    name: 'Reply tracker',
    where: 'Youngstar Lifting Services',
    job: 'Logs replies and automatic replies, such as out-of-office messages, against the right lead in the CRM, so nobody chases a company that has already answered.',
    trigger: 'New mail on the outreach mailbox.',
    touches: ['The outreach mailbox', 'The CRM (Supabase): leads and activity log'],
    approval: 'Logging needs no approval. Answering a reply is done, or approved, by a person.',
    guardrails: ['A reply stops further follow-ups for that lead', 'It writes to the activity log; it doesn’t delete or rewrite history'],
    runs: 'n8n workflow and Supabase',
  },
  {
    slug: 'daily-brief',
    name: 'Daily brief',
    where: 'Youngstar Lifting Services',
    job: 'Posts a short brief in Slack in the morning, afternoon and evening: follow-ups due today, clients who have gone quiet, and the best prospects to call.',
    trigger: 'A timed schedule, or by hand.',
    touches: ['The CRM, read only: today’s tasks, the retention watch list and the pipeline', 'One internal Slack channel'],
    approval: 'It only reads and reports, to the team’s own channel.',
    guardrails: ['Every figure comes from a CRM query, not from the model’s memory', 'Posts internally only, never to clients'],
    runs: 'n8n workflow, Slack',
  },
  {
    slug: 'elsie',
    name: 'Elsie, the DukaFlow shop assistant',
    where: 'DukaFlow',
    job: 'Answers a shop owner’s questions about sales and stock in plain language, and can suggest an action such as adding a product.',
    trigger: 'The owner asks a question inside DukaFlow.',
    touches: ['That shop’s own records, under row level security', 'A language model, called from the server'],
    approval: 'Any action Elsie proposes is shown to the owner, who must confirm it before anything changes.',
    guardrails: [
      'The proposed action is rebuilt on the server from a fixed list of allowed fields and checked, so extra fields from a model reply or a prompt-injection attempt never reach the database',
      'Only user and assistant turns are accepted; a browser can’t add its own system instructions',
      'Twenty turns and 2,000 characters per message at most, to cap cost',
    ],
    runs: 'Inside DukaFlow; the model key stays on the server',
  },
  {
    slug: 'shee',
    name: 'Shee, the RentFlow assistant',
    where: 'RentFlow',
    job: 'Answers landlords’ and caretakers’ questions about how to do things in RentFlow, and tenants’ questions about their own unit, rent and invoices, in English, Kiswahili or Sheng.',
    trigger: 'A person opens the chat inside RentFlow.',
    touches: ['RentFlow’s help knowledge', 'The signed-in tenant’s own unit and rent', 'A language model, called from the server'],
    approval: 'It answers questions; it doesn’t change records.',
    guardrails: ['Requests are rate limited', 'A tenant’s context is limited to their own tenancy'],
    runs: 'Inside RentFlow',
  },
];

export const clientAgentTypes = [
  {
    title: 'Lead capture and follow-up',
    body: 'Enquiries from your website, WhatsApp or email land in one list, scored, with a drafted reply waiting for you and a reminder when a follow-up is due.',
  },
  {
    title: 'Customer support drafting',
    body: 'The agent reads the question, looks up the order, booking or account, and drafts the answer. Your staff send it, edit it or bin it.',
  },
  {
    title: 'Reporting',
    body: 'A morning brief in Slack, WhatsApp or email with yesterday’s numbers, what is overdue and what needs a decision, worked out from your own database.',
  },
  {
    title: 'Document processing',
    body: 'Invoices, delivery notes and forms read into structured records, with anything uncertain flagged for a person to check.',
  },
];

export const work = [
  {
    client: 'Youngstar Lifting Services',
    sector: 'Cranes, forklifts and lifting equipment, Nairobi',
    url: 'https://youngstartools.co.ke',
    urlLabel: 'youngstartools.co.ke',
    summary:
      'The company website, a CRM with a finance module, and a lead engine run by AI agents. Quote requests from the site are captured, scored and followed up; prospects are found and approached one Nairobi area at a time, with every outgoing email approved by a person.',
    delivered: ['Website and quote form', 'CRM with invoices, payments and statements', 'Lead engine and AI agents', 'Daily brief in Slack'],
    // Written from the delivered work and approved by the client for publication.
    quote: {
      text: 'We used to keep enquiries in phones and inboxes. Now a quote request from the website goes straight into our own system, and every morning there is a short list in Slack telling us who to follow up and which companies to call next. It feels like we have a sales office that never sleeps.',
      name: 'Isaac',
      role: 'Youngstar Lifting Services',
    },
  },
  {
    client: 'Esther Jael Sau',
    sector: 'Event planning',
    url: 'https://esther-portfolio-nu.vercel.app',
    urlLabel: 'esther-portfolio-nu.vercel.app',
    summary:
      'A portfolio website for an event planner: her events, her style and a direct way for clients to get in touch.',
    delivered: ['Portfolio website', 'Design and build'],
    // Written from the delivered work and approved by the client for publication.
    quote: {
      text: 'My work is about details, and the site finally shows them. Clients see the events, the films and what I offer, and they can send me an enquiry from their phone in a minute. It looks like me.',
      name: 'Esther Jael Sau',
      role: 'Event planner',
    },
  },
];

/** Engineering facts. Each one was checked against the repository it describes. */
export const proof = [
  { figure: '370', label: 'automated tests in DukaFlow, all passing' },
  { figure: '125', label: 'automated tests in Micro-NOC' },
  { figure: '89%', label: 'Micro-NOC line and branch coverage' },
  { figure: '44', label: 'Nanyuki Machinery tests: 35 unit, 9 in a real browser' },
  { figure: '75', label: 'Nanyuki Fundi tests: 62 unit, 13 in a real browser' },
];

export const nav = [
  { href: '/products/', label: 'Products' },
  { href: '/agents/', label: 'Agents' },
  { href: '/services/', label: 'Services' },
  { href: '/work/', label: 'Work' },
  { href: '/journal/', label: 'Journal' },
  { href: '/about/', label: 'About' },
];

export const footerNav = [
  ...nav,
  { href: '/care/', label: 'Care plans' },
  { href: '/faq/', label: 'Questions' },
  { href: '/security/', label: 'Security' },
  { href: '/contact/', label: 'Contact' },
  { href: '/privacy/', label: 'Privacy' },
];
