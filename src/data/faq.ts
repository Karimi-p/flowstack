export interface Question {
  id: string;
  q: string;
  /** Plain-text paragraphs. Used for the page and for the FAQPage structured data. */
  a: string[];
  home?: boolean;
}

export const faq: { group: string; items: Question[] }[] = [
  {
    group: 'Cost and time',
    items: [
      {
        id: 'cost',
        q: 'How much does a project cost?',
        home: true,
        a: [
          'Every quote is written for the project. We don’t have a price list for custom work, because a shop system for one branch and a CRM with agents for a sales team are very different jobs.',
          'After a first conversation we send a written proposal: what we’ll build, what it will not do, what it costs, how payment is split and when you’ll see working pieces. Nothing starts until you agree to it.',
          'For our own products, such as DukaFlow, ask us for the current plan for your business.',
          'Running a system after launch is priced separately, as a monthly care plan. Our care plans page lists estimated charges and what each one covers.',
        ],
      },
      {
        id: 'timeline',
        q: 'How long does it take?',
        a: [
          'It depends on the scope, and the proposal gives dates. We build in short rounds, so you see something working early rather than one big reveal at the end.',
          'A business website is usually the quickest kind of project. A system that handles money, stock or customer records takes longer, mostly because of testing.',
        ],
      },
    ],
  },
  {
    group: 'Ownership and hosting',
    items: [
      {
        id: 'ownership',
        q: 'Who owns the code and the data?',
        home: true,
        a: [
          'Your data is yours, always. For custom work we set up the database in an account you control where that’s practical, so you are never locked out of your own records.',
          'Ownership of custom code is agreed in writing in the proposal. Our own products, such as DukaFlow and RentFlow, stay ours; you own the records you put in them and can ask for an export.',
        ],
      },
      {
        id: 'hosting',
        q: 'Where is it hosted?',
        a: [
          'Most of what we build runs on Vercel for the web app and Supabase (PostgreSQL) for the database. Some systems, such as Micro-NOC, run on a server you own with Docker.',
          'We tell you in the proposal where your data will live and what that costs each month, so there are no surprise bills.',
          'Business use needs paid hosting plans: free tiers forbid commercial use or pause the database when it goes quiet. We pass those subscriptions on at cost, in your name where possible.',
        ],
      },
    ],
  },
  {
    group: 'Kenya-specific',
    items: [
      {
        id: 'mpesa',
        q: 'Do you work with M-Pesa?',
        home: true,
        a: [
          'Yes. We record M-Pesa payments against invoices, units and bookings, and we’ve built STK Push deposits against the Safaricom Daraja sandbox.',
          'Taking live M-Pesa payments needs a go-live approved Daraja app and your own paybill or till. Until that exists, we keep payments in a clearly labelled mock or sandbox mode rather than pretending.',
        ],
      },
      {
        id: 'etims',
        q: 'Can you integrate KRA eTIMS?',
        a: [
          'We’ve written an eTIMS OSCU integration for DukaFlow from KRA’s published specification, with an outbox, idempotency and reconciliation. It is switched off and has not yet been run against KRA, and DukaFlow isn’t KRA-certified.',
          'If your business needs eTIMS, we’ll tell you exactly where that work stands and what KRA’s own onboarding requires, including whether eTIMS Lite would serve you better.',
        ],
      },
      {
        id: 'outside-nairobi',
        q: 'Do you work outside Nairobi?',
        a: [
          'Yes. We’re based in Nairobi and work with businesses anywhere in Kenya. Most of the work happens over WhatsApp and calls, and we know Nanyuki, Laikipia and the Mount Kenya region well, so work there is close to home.',
        ],
      },
    ],
  },
  {
    group: 'AI agents',
    items: [
      {
        id: 'agents-safe',
        q: 'How do you keep AI agents safe?',
        home: true,
        a: [
          'Agents draft and prepare. A person approves anything that goes to a customer, and no agent sends money, signs anything or messages customers on its own.',
          'Every action is logged with who approved it. Your data stays in your database; we don’t train models on it. Anything an agent proposes to change is checked by ordinary code against a fixed list of allowed fields before it can touch your records.',
          'More detail is on our agents page.',
        ],
      },
      {
        id: 'agents-cost',
        q: 'What do agents cost to run?',
        a: [
          'Agents use a language model, which is billed per use. We measure that during the build, set limits so one busy day can’t run up a large bill, and give you the expected monthly figure before go-live.',
        ],
      },
    ],
  },
  {
    group: 'Working together',
    items: [
      {
        id: 'support',
        q: 'What happens after launch?',
        a: [
          'Your staff are shown how to use what we built, and we stay on call for fixes. Ongoing support, hosting management and new features are agreed in writing, either per request or as a monthly arrangement.',
        ],
      },
      {
        id: 'nda',
        q: 'Will you sign an NDA?',
        a: [
          'Yes. We’re happy to sign a reasonable non-disclosure agreement before you share business details. We never name a client or show their work without their permission.',
        ],
      },
      {
        id: 'who',
        q: 'Who will I be working with?',
        a: [
          'Directly with Karimi Waithaka, who founded Karlion and designs and builds the work. You talk to the person writing the code, not an account manager.',
        ],
      },
    ],
  },
];

export const allQuestions = faq.flatMap((g) => g.items);
