export const CONTACT_EMAIL = 'munshisakib094@gmail.com';
export const NAV_LINKS = ['Home', 'About', 'Projects', 'Services', 'Certifications', 'Contact'];

export const AVATARS = [
  { initials: 'AR', bg: 'from-amber-500 to-orange-700' },
  { initials: 'MK', bg: 'from-slate-500 to-slate-700' },
  { initials: 'NS', bg: 'from-emerald-500 to-teal-700' },
  { initials: 'RH', bg: 'from-rose-500 to-orange-600' },
  { initials: 'TD', bg: 'from-sky-500 to-indigo-700' },
];

export const CERTIFICATIONS = [
  'Data Analytics with Power BI — Simplilearn',
  'Business Intelligence & SQL Mastery — Simplilearn',
  'Python for Data Science & Forecasting — Simplilearn',
  'Excel Dashboards & Data Visualization — Simplilearn',
];

export const CERTIFICATION_CARDS = [
  {
    key: 'powerbi',
    title: 'Data Analytics with Power BI',
    issuer: 'Simplilearn',
    code: 'CERT-PBI-01',
    shortDesc: 'Interactive DAX modeling, Power Query ETL, and executive dashboard design.',
    tags: ['Power BI', 'DAX', 'Simplilearn'],
    surface: 'from-[#1f130d] via-[#140d09] to-[#0c0806]',
    badge: 'Verified Credential',
  },
  {
    key: 'sql',
    title: 'Business Intelligence & SQL Mastery',
    issuer: 'Simplilearn',
    code: 'CERT-SQL-02',
    shortDesc: 'Relational schemas, complex joins, window functions, and BI reporting architecture.',
    tags: ['SQL', 'BI Modeling', 'Simplilearn'],
    surface: 'from-[#1a1410] via-[#130d0a] to-[#0b0806]',
    badge: 'Verified Credential',
  },
  {
    key: 'python',
    title: 'Python for Data Science & Forecasting',
    issuer: 'Simplilearn',
    code: 'CERT-PY-03',
    shortDesc: 'Exploratory analysis, Pandas pipelines, and time-series sales forecasting models.',
    tags: ['Python', 'Forecasting', 'Simplilearn'],
    surface: 'from-[#1d120b] via-[#130c09] to-[#0b0806]',
    badge: 'Verified Credential',
  },
  {
    key: 'excel',
    title: 'Excel Dashboards & Data Visualization',
    issuer: 'Simplilearn',
    code: 'CERT-XLS-04',
    shortDesc: 'Pivot analytics, automated KPI scorecards, and stakeholder-ready visual storytelling.',
    tags: ['Excel', 'Visualization', 'Simplilearn'],
    surface: 'from-[#1c130e] via-[#140d09] to-[#0b0806]',
    badge: 'Verified Credential',
  },
];

export const PORTRAIT_SRC = 'https://drive.google.com/thumbnail?id=1nPSWwzzRNMqz-t77OyEIE2iYqkLyZ_N6&sz=w1600';

export const PROJECTS = {
  blinkit: {
    key: 'blinkit',
    github: 'https://github.com/munshi-sakib/BlinKit-Bi-Project',
    title: 'Blinkit Sales Analysis Dashboard',
    shortDesc: 'Interactive sales performance and operational insights tracker.',
    tags: ['Power BI', 'DAX', 'Excel'],
    image: '/images/blinkit-dashboard.jpg',
    desc: 'Interactive retail sales analytics suite tracking total sales, order volume, average order value, category contribution, and store-tier performance in real time.',
    metrics: [
      { label: 'Sales Analyzed', value: '$2.4M' },
      { label: 'YoY Growth', value: '+14.2%' },
      { label: 'Orders Tracked', value: '68.4K' },
    ],
  },
  walmart: {
    key: 'walmart',
    github: 'https://github.com/munshi-sakib/Walmart-Sales-Analysis',
    title: 'Walmart Sales Predictive Analysis',
    shortDesc: 'Time-series sales forecasting and inventory demand prediction.',
    tags: ['Python', 'Excel', 'SQL'],
    image: '/images/walmart-dashboard.jpg',
    desc: 'End-to-end time-series forecasting dashboard predicting Q4 revenue trends, promotional lift, and store inventory replenishment windows using historical retail sales.',
    metrics: [
      { label: 'Forecast Revenue', value: '$3.42M' },
      { label: 'Projected Lift', value: '+18.4%' },
      { label: 'Model Pipeline', value: 'Python' },
    ],
  },
  executive: {
    key: 'executive',
    github: 'https://github.com/munshi-sakib/PhonePe--Excel--Analysis',
    title: 'PhonePe UPI Transaction Dashboard',
    shortDesc: 'Showcases revenue trends, margins, and quarterly executive KPIs.',
    tags: ['Power BI', 'Finance', 'SQL'],
    image: '/images/phonepe-dashboard.jpg',
    desc: 'Minimalist corporate reporting workspace built for leadership teams to inspect operating margins, monthly revenue trajectories, and quarterly growth targets at a glance.',
    metrics: [
      { label: 'Margin Tracked', value: '19.3%' },
      { label: 'On-Target KPIs', value: '96%' },
      { label: 'Refresh Mode', value: 'Daily' },
    ],
  },
  retention: {
    key: 'retention',
    github: 'https://github.com/munshi-sakib/E-Commerce-Sales-Analysis',
    title: 'E-commerce Customer Retention Tracker',
    shortDesc: 'Cohort heatmap model converting first-time buyers into loyal advocates.',
    tags: ['SQL', 'Tableau', 'Analytics'],
    image: '/images/ecommerce-dashboard.jpg',
    desc: 'Cohort heatmap and lifecycle retention tracker showing monthly customer stickiness, net revenue retention, and churn vs. retained segments across buyer tiers.',
    metrics: [
      { label: 'Retention Rate', value: '68.4%' },
      { label: 'Net Retention', value: '112%' },
      { label: 'Avg. Lifetime', value: '14.2 mo' },
    ],
  },
};
