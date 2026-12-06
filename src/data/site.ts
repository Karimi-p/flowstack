export const company = {
  name: 'Karlion',
  legalName: 'Karlion',
  tagline: 'Software for the businesses that keep Kenya running.',
  description:
    'Karlion is a software company in Nanyuki, Kenya. We build business software, websites, network monitoring and automation for shops, landlords, ISPs and contractors.',
  founder: 'Peter Karimi Waithaka',
  email: 'karimipeter350@gmail.com',
  phoneDisplay: '+254 769 234 247',
  phoneE164: '+254769234247',
  whatsapp: 'https://wa.me/254769234247',
  locality: 'Nanyuki',
  region: 'Laikipia County',
  country: 'KE',
  countryName: 'Kenya',
  // Nanyuki sits just north of the equator.
  coordinates: { lat: 0.0167, lng: 37.0742, label: '0°01′N 37°04′E' },
};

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
  demo?: string;
  screen: string;
  screenAlt: string;
}

export const products: Product[] = [
  {
    slug: 'dukaflow',
    name: 'DukaFlow',
    status: 'live',
    statusNote: 'eTIMS integration pending KRA approval',
    summary: 'Sales, stock, customers, receipts and invoicing for Kenyan shops.',
    audience: 'Shops, hardware stores, agrovets and wholesalers',
    intro:
      'DukaFlow runs the counter and the back office of a shop from one place. Ring up a sale, print the receipt, and the stock count moves with it. When the internet drops, the till keeps working and syncs when the connection returns.',
    features: [
      {
        title: 'Point of sale that works offline',
        body: 'Sales keep going through power and network cuts. Everything syncs once the shop is back online.',
      },
      {
        title: 'Stock that counts itself',
        body: 'Every sale and delivery updates stock levels, so you can see what is running low before a customer asks for it.',
      },
      {
        title: 'Customers, receipts and invoices',
        body: 'Keep customer records, issue receipts at the counter and send invoices for credit sales.',
      },
      {
        title: 'KRA eTIMS',
        body: 'eTIMS integration is built and pending KRA approval. It is not certified yet, and we will say so until it is.',
      },
    ],
    demo: 'https://dukaflow-kappa.vercel.app',
    screen: '/screens/dukaflow.svg',
    screenAlt: 'Illustration of the DukaFlow point-of-sale screen with a basket of items and a total.',
  },
  {
    slug: 'rentflow',
    name: 'RentFlow',
    status: 'live',
    summary: 'Rental property management for landlords, tenants and caretakers, with M-Pesa rent collection.',
    audience: 'Landlords, property managers and caretakers',
    intro:
      'RentFlow keeps units, tenants and rent in one record that the landlord, the caretaker and the tenant can each see from their side. Rent is paid by M-Pesa and lands against the right unit without anyone copying codes into a notebook.',
    features: [
      {
        title: 'M-Pesa rent collection',
        body: 'Tenants pay by M-Pesa and each payment is matched to their unit and month.',
      },
      {
        title: 'One view per role',
        body: 'Landlords see the whole portfolio, caretakers see the buildings they look after, tenants see their own balance and receipts.',
      },
      {
        title: 'Units and tenancies',
        body: 'Track which units are let, who is in them and who is behind on rent.',
      },
    ],
    demo: 'https://rentflow-ten.vercel.app',
    screen: '/screens/rentflow.svg',
    screenAlt: 'Illustration of the RentFlow landlord view listing units, tenants and rent status.',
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
      {
        title: 'Trips across Kenya',
        body: 'Browse adventure and cycling trips by route and date.',
      },
      {
        title: 'Booking in a few steps',
        body: 'Pick a trip, choose a date and reserve a place.',
      },
    ],
    demo: 'https://ascend-x-three.vercel.app',
    screen: '/screens/ascendx.svg',
    screenAlt: 'Illustration of the AscendX trip listing with a route card and a booking button.',
  },
  {
    slug: 'micro-noc',
    name: 'Micro-NOC',
    status: 'development',
    summary: 'MikroTik network monitoring for ISPs.',
    audience: 'Small and regional internet service providers',
    intro:
      'Micro-NOC is a monitoring desk for ISPs that run on MikroTik. It comes out of daily NOC work: knowing which link went down, when, and who is affected, before customers start calling.',
    features: [
      {
        title: 'Built for MikroTik',
        body: 'Watches MikroTik routers and links across your network.',
      },
      {
        title: 'Made by a NOC operator',
        body: 'Designed around how a network operations desk actually works through an outage.',
      },
    ],
    screen: '/screens/micro-noc.svg',
    screenAlt: 'Illustration of the Micro-NOC dashboard showing router status rows.',
  },
  {
    slug: 'nanyuki-machinery',
    name: 'Nanyuki Machinery',
    status: 'development',
    summary: 'Farm and construction equipment hire marketplace for Laikipia.',
    audience: 'Farmers, contractors and equipment owners in Laikipia',
    intro:
      'Nanyuki Machinery connects people who need a tractor, an excavator or a lorry for a few days with owners in Laikipia whose machines would otherwise sit idle.',
    features: [
      {
        title: 'Farm and construction equipment',
        body: 'One place to find machines for the field and the building site.',
      },
      {
        title: 'Local to Laikipia',
        body: 'Owners and hirers in the same county, so machines do not travel far.',
      },
    ],
    screen: '/screens/nanyuki-machinery.svg',
    screenAlt: 'Illustration of the Nanyuki Machinery listing with a tractor and an excavator available for hire.',
  },
];

export const services = [
  {
    slug: 'software',
    title: 'Business software and web apps',
    body: 'Systems built around how your business already works: stock, bookings, rentals, field jobs, approvals. We start from your paper forms and spreadsheets, not from a template.',
    includes: ['Point of sale, inventory and invoicing', 'Customer and lead records', 'M-Pesa payments', 'Staff roles and permissions'],
  },
  {
    slug: 'websites',
    title: 'Websites for businesses',
    body: 'Fast, plain-spoken websites that tell customers what you do and make it easy to call, WhatsApp or ask for a quote. Built to load well on a phone over a mobile connection.',
    includes: ['Design and copy', 'Quote and enquiry forms', 'Search engine basics', 'Hosting set-up'],
  },
  {
    slug: 'networks',
    title: 'Network and NOC services',
    body: 'MikroTik configuration, monitoring and troubleshooting from someone who works a network operations desk every day.',
    includes: ['MikroTik routing and firewall', 'Link and device monitoring', 'Outage response', 'Network documentation'],
  },
  {
    slug: 'automation',
    title: 'Automation and AI workflows',
    body: 'Take the repetitive work off your staff: leads that file themselves, follow-ups that go out on time, reports that arrive in the morning. AI is used where it saves time, with a person approving what goes out.',
    includes: ['Lead capture and follow-up', 'Workflow automation', 'AI drafting with human approval', 'Reporting'],
  },
];

export const work = [
  {
    client: 'Youngstar Lifting Services',
    sector: 'Heavy cranes and logistics, Nairobi',
    url: 'https://youngstartools.co.ke',
    urlLabel: 'youngstartools.co.ke',
    summary:
      'The company website, and the CRM and lead system behind it. Enquiries from the site are captured, recorded and followed up, so the sales team works from one list instead of a scattered inbox.',
    delivered: ['Website', 'CRM', 'Lead capture and follow-up'],
  },
  {
    client: 'Esther Jael Sau',
    sector: 'Event planning',
    summary:
      'A portfolio website for an event planner: her events, her style and a direct way for clients to get in touch.',
    delivered: ['Portfolio website'],
  },
];

export const nav = [
  { href: '/products/', label: 'Products' },
  { href: '/services/', label: 'Services' },
  { href: '/work/', label: 'Work' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];
