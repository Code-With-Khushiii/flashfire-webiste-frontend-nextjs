export interface PricingFeature {
  title: string;
  description: string;
}

export interface PricingPlan {
  title: string;
  tag?: string;
  subTitle: string;
  description: string;
  price: string;
  oldPrice?: string;
  features: PricingFeature[];
  inheritsFrom?: string;
  addOn?: boolean;
  highlight?: boolean;
  paymentLink?: string;
}

export const usPricingPlans: PricingPlan[] = [
  {
    title: "PRIME",
    subTitle: "160 Applications",
    description: "Entry plan to start your job search",
    price: "$99",
    oldPrice: "$159",
    features: [
      { title:"No Time Constraint", description: "Until your applications are completed" },
      { title:"We Find Jobs", description: "We find & apply to jobs for you" },
      { title:"AI Custom Resumes", description: "Tailored resume for every application" },
      { title:"Expert Resume Writing", description: "Our professional team reviews & builds your resume from scratch" },
    ],
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/28EeVfbBC7qO82k5K73AY2w",
  },
  {
    title: "IGNITE",
    subTitle: "250 Applications",
    description: "For senior professionals & executives",
    price: "$199",
    oldPrice: "$299",
    features: [
      { title:"No Time Constraint", description: "Until your applications are completed" },
      { title:"We Find Jobs", description: "We find & apply to jobs for you" },
      { title:"AI Custom Resumes", description: "Tailored resume for every application" },
      { title:"Expert Resume Writing", description: "Our professional team reviews & builds your resume from scratch" },
    ],
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/bJe28t7lm12qaasa0n3AY02",
  },
  {
    title: "PROFESSIONAL",
    tag: "ECONOMICAL",
    subTitle: "500 Applications",
    description: "Best for mid-level professionals",
    price: "$349",
    oldPrice: "$449",
    inheritsFrom: "IGNITE",
    features: [
      { title:"No Time Constraint", description: "Until your applications are completed" },
      { title:"We Find Jobs", description: "We find & apply to jobs for you" },
      { title:"LinkedIn Makeover", description: "Let recruiters come to you" },
      { title:"Interview Prep Material", description: "Resources to help you ace interviews" },
    ],
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/14A6oJcFGfXkgyQfkH3AY03",
  },
  {
    title: "EXECUTIVE",
    tag: "MOST POPULAR",
    subTitle: "1200 Applications",
    description: "For new grads & early professionals",
    price: "$599",
    oldPrice: "$699",
    inheritsFrom: "PROFESSIONAL",
    features: [
      { title:"1 Cover Letter", description: "1 cover letter used for all applications" },
      { title:"Emailing Recruiters", description: "We personally reach out to recruiters for you" },
      { title:"Portfolio Website", description: "We build a personal site to showcase your projects, skills & achievements" },
    ],
    addOn: true,
    highlight: true,
    paymentLink: "https://buy.stripe.com/eVq7sNfRS4eCciAgoL3AY04",
  },
];

/** UK / EU checkout links, charged in GBP. */
export const UK_STRIPE_LINKS = {
  PRIME: "https://buy.stripe.com/aFa7sNeNOfXk0zS1tR3AY2x",
  IGNITE: "https://buy.stripe.com/dRm6oJ5dedPcdmEdcz3AY0P",
  PROFESSIONAL: "https://buy.stripe.com/6oUeVffRS26ueqI0pN3AY0X",
  EXECUTIVE: "https://buy.stripe.com/8x23cxfRS9yW6Yg0pN3AY12",
} as const;

export const ukPricingPlans: PricingPlan[] = [
  {
    title: "PRIME",
    subTitle: "160 Applications",
    description: "Entry plan to start your job search",
    price: "£82",
    oldPrice: "£129",
    features: [
      { title:"No Time Constraint", description: "Until your applications are completed" },
      { title:"We Find Jobs", description: "We find & apply to jobs for you" },
      { title:"AI Custom CVs", description: "Tailored cv for every application" },
      { title:"Expert CV Writing", description: "Our professional team reviews & builds your cv from scratch" },
    ],
    addOn: true,
    highlight: false,
    paymentLink: UK_STRIPE_LINKS.PRIME,
  },
  {
    title: "IGNITE",
    subTitle: "250 Applications",
    description: "For senior professionals & executives",
    price: "£149",
    oldPrice: "£229",
    features: [
      { title:"No Time Constraint", description: "Until your applications are completed" },
      { title:"We Find Jobs", description: "We find & apply to jobs for you" },
      { title:"AI Custom CVs", description: "Tailored CV for every application" },
      { title:"Expert CV Writing", description: "Our professional team reviews & builds your CV from scratch" },
    ],
    addOn: true,
    highlight: false,
    paymentLink: UK_STRIPE_LINKS.IGNITE,
  },
  {
    title: "PROFESSIONAL",
    tag: "ECONOMICAL",
    subTitle: "500 Applications",
    description: "Best for mid-level professionals",
    price: "£299",
    oldPrice: "£339",
    inheritsFrom: "IGNITE",
    features: [
      { title:"No Time Constraint", description: "Until your applications are completed" },
      { title:"We Find Jobs", description: "We find & apply to jobs for you" },
      { title:"LinkedIn Makeover", description: "Let recruiters come to you" },
      { title:"Interview Prep Material", description: "Resources to help you ace interviews" },
    ],
    addOn: true,
    highlight: false,
    paymentLink: UK_STRIPE_LINKS.PROFESSIONAL,
  },
  {
    title: "EXECUTIVE",
    tag: "MOST POPULAR",
    subTitle: "1200 Applications",
    description: "For new grads & early professionals",
    price: "£499",
    oldPrice: "£529",
    inheritsFrom: "PROFESSIONAL",
    features: [
      { title:"1 Cover Letter", description: "1 cover letter used for all applications" },
      { title:"Emailing Recruiters", description: "We personally reach out to recruiters for you" },
      { title:"Portfolio Website", description: "We build a personal site to showcase your projects, skills & achievements" },
    ],
    addOn: true,
    highlight: true,
    paymentLink: UK_STRIPE_LINKS.EXECUTIVE,
  },
];

export const canadaPricingPlans: PricingPlan[] = [
  {
    title: "IGNITE",
    subTitle: "250 Applications",
    description: "For senior professionals & executives",
    price: "CA$239",
    oldPrice: "CA$389",
    features: [
      { title:"No Time Constraint", description: "Until your applications are completed" },
      { title:"We Find Jobs", description: "We find & apply to jobs for you" },
      { title:"AI Custom Resumes", description: "Tailored resume for every application" },
      { title:"Expert Resume Writing", description: "Our professional team reviews & builds your resume from scratch" },
    ],
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/fZubJ3eNO6mKaasfkH3AY0k",
  },
  {
    title: "PROFESSIONAL",
    tag: "ECONOMICAL",
    subTitle: "500 Applications",
    description: "Best for mid-level professionals",
    price: "CA$409",
    oldPrice: "CA$619",
    inheritsFrom: "IGNITE",
    features: [
      { title:"No Time Constraint", description: "Until your applications are completed" },
      { title:"We Find Jobs", description: "We find & apply to jobs for you" },
      { title:"LinkedIn Makeover", description: "Let recruiters come to you" },
      { title:"Interview Prep Material", description: "Resources to help you ace interviews" },
    ],
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/8x28wReNOaD00zS7Sf3AY0l",
  },
  {
    title: "EXECUTIVE",
    tag: "MOST POPULAR",
    subTitle: "1200 Applications",
    description: "For new grads & early professionals",
    price: "CA$799",
    oldPrice: "CA$949",
    inheritsFrom: "PROFESSIONAL",
    features: [
      { title:"1 Cover Letter", description: "1 cover letter used for all applications" },
      { title:"Emailing Recruiters", description: "We personally reach out to recruiters for you" },
      { title:"Portfolio Website", description: "We build a personal site to showcase your projects, skills & achievements" },
    ],
    addOn: true,
    highlight: true,
    paymentLink: "https://buy.stripe.com/7sY9AV3566mKgyQ0pN3AY0m",
  },
];

/** Australia checkout links, charged in AUD. */
export const AU_STRIPE_LINKS = {
  IGNITE: "https://buy.stripe.com/14AfZj49a3aygyQdcz3AY1d",
  PROFESSIONAL: "https://buy.stripe.com/eVqdRb8pq8uS0zSgoL3AY1e",
  EXECUTIVE: "https://buy.stripe.com/5kQdRbfRS5iG3M42xV3AY1f",
} as const;

/** Europe (/en-eu) checkout links, charged in EUR. */
export const EU_STRIPE_LINKS = {
  PRIME: "https://buy.stripe.com/aFa4gBgVW3ay0zSegD3AY2y",
  IGNITE: "https://buy.stripe.com/14AeVf35612q82k8Wj3AY1k",
  PROFESSIONAL: "https://buy.stripe.com/cNifZj21212qgyQgoL3AY1l",
  EXECUTIVE: "https://buy.stripe.com/14A00lgVW8uS82kgoL3AY1m",
} as const;

const EU_PRICES: Record<string, { price: string; oldPrice: string; link: string }> = {
  PRIME: { price: "€99", oldPrice: "€159", link: EU_STRIPE_LINKS.PRIME },
  IGNITE: { price: "€169", oldPrice: "€249", link: EU_STRIPE_LINKS.IGNITE },
  PROFESSIONAL: { price: "€299", oldPrice: "€399", link: EU_STRIPE_LINKS.PROFESSIONAL },
  EXECUTIVE: { price: "€499", oldPrice: "€649", link: EU_STRIPE_LINKS.EXECUTIVE },
};

export const euPricingPlans: PricingPlan[] = ukPricingPlans.map((plan) => {
  const eu = EU_PRICES[plan.title];
  return eu ? { ...plan, price: eu.price, oldPrice: eu.oldPrice, paymentLink: eu.link } : plan;
});

// ---------------------------------------------------------------------------
// Gulf pricing plans — one set per currency (AED, SAR, QAR, KWD, BHD, OMR)
// Payment links: replace the placeholder strings with real Stripe checkout
// URLs once you create them in the Stripe dashboard (live mode).
// ---------------------------------------------------------------------------

const GULF_FEATURES_IGNITE = [
  { title: "No Time Constraint", description: "Until your applications are completed" },
  { title: "We Find Jobs", description: "We find & apply to jobs for you" },
  { title: "AI Custom Resumes", description: "Tailored resume for every application" },
  { title: "Expert Resume Writing", description: "Our professional team reviews & builds your resume from scratch" },
];
const GULF_FEATURES_PROFESSIONAL = [
  { title: "No Time Constraint", description: "Until your applications are completed" },
  { title: "We Find Jobs", description: "We find & apply to jobs for you" },
  { title: "LinkedIn Makeover", description: "Let recruiters come to you" },
  { title: "Interview Prep Material", description: "Resources to help you ace interviews" },
];
const GULF_FEATURES_EXECUTIVE = [
  { title: "1 Cover Letter", description: "1 cover letter used for all applications" },
  { title: "Emailing Recruiters", description: "We personally reach out to recruiters for you" },
  { title: "Portfolio Website", description: "We build a personal site to showcase your projects, skills & achievements" },
];

/** AED — UAE Dirham (1 USD ≈ 3.67 AED) */
export const aedPricingPlans: PricingPlan[] = [
  {
    title: "PRIME",
    subTitle: "160 Applications",
    description: "Entry plan to start your job search",
    price: "AED 369",
    oldPrice: "AED 589",
    features: [
      { title: "No Time Constraint", description: "Until your applications are completed" },
      { title: "We Find Jobs", description: "We find & apply to jobs for you" },
      { title: "AI Custom Resumes", description: "Tailored resume for every application" },
      { title: "Expert Resume Writing", description: "Our professional team reviews & builds your resume from scratch" },
    ],
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/dRmcN79tucL8aas1tR3AY2z",
  },
  {
    title: "IGNITE",
    subTitle: "250 Applications",
    description: "For senior professionals & executives",
    price: "AED 739",
    oldPrice: "AED 1,099",
    features: GULF_FEATURES_IGNITE,
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/8x2aEZaxycL82I0b4r3AY2A",
  },
  {
    title: "PROFESSIONAL",
    tag: "ECONOMICAL",
    subTitle: "500 Applications",
    description: "Best for mid-level professionals",
    price: "AED 1,299",
    oldPrice: "AED 1,649",
    inheritsFrom: "IGNITE",
    features: GULF_FEATURES_PROFESSIONAL,
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/9B6eVfdJK6mKfuMfkH3AY2B",
  },
  {
    title: "EXECUTIVE",
    tag: "MOST POPULAR",
    subTitle: "1200 Applications",
    description: "For new grads & early professionals",
    price: "AED 2,199",
    oldPrice: "AED 2,569",
    inheritsFrom: "PROFESSIONAL",
    features: GULF_FEATURES_EXECUTIVE,
    addOn: true,
    highlight: true,
    paymentLink: "https://buy.stripe.com/dRm7sN49abH41DWb4r3AY2C",
  },
];

/** SAR — Saudi Riyal (1 USD ≈ 3.75 SAR) */
export const sarPricingPlans: PricingPlan[] = [
  {
    title: "PRIME",
    subTitle: "160 Applications",
    description: "Entry plan to start your job search",
    price: "SAR 379",
    oldPrice: "SAR 599",
    features: [
      { title: "No Time Constraint", description: "Until your applications are completed" },
      { title: "We Find Jobs", description: "We find & apply to jobs for you" },
      { title: "AI Custom Resumes", description: "Tailored resume for every application" },
      { title: "Expert Resume Writing", description: "Our professional team reviews & builds your resume from scratch" },
    ],
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/eVqdRb8pq9yW1DWegD3AY2D",
  },
  {
    title: "IGNITE",
    subTitle: "250 Applications",
    description: "For senior professionals & executives",
    price: "SAR 749",
    oldPrice: "SAR 1,119",
    features: GULF_FEATURES_IGNITE,
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/bJecN7eNOaD05Uc8Wj3AY2E",
  },
  {
    title: "PROFESSIONAL",
    tag: "ECONOMICAL",
    subTitle: "500 Applications",
    description: "Best for mid-level professionals",
    price: "SAR 1,319",
    oldPrice: "SAR 1,689",
    inheritsFrom: "IGNITE",
    features: GULF_FEATURES_PROFESSIONAL,
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/7sY8wRfRSbH496o1tR3AY2F",
  },
  {
    title: "EXECUTIVE",
    tag: "MOST POPULAR",
    subTitle: "1200 Applications",
    description: "For new grads & early professionals",
    price: "SAR 2,249",
    oldPrice: "SAR 2,619",
    inheritsFrom: "PROFESSIONAL",
    features: GULF_FEATURES_EXECUTIVE,
    addOn: true,
    highlight: true,
    paymentLink: "https://buy.stripe.com/4gMdRb7lmaD082kc8v3AY2G",
  },
];

/** QAR — Qatari Riyal (1 USD ≈ 3.64 QAR) */
export const qarPricingPlans: PricingPlan[] = [
  {
    title: "PRIME",
    subTitle: "160 Applications",
    description: "Entry plan to start your job search",
    price: "QAR 369",
    oldPrice: "QAR 579",
    features: [
      { title: "No Time Constraint", description: "Until your applications are completed" },
      { title: "We Find Jobs", description: "We find & apply to jobs for you" },
      { title: "AI Custom Resumes", description: "Tailored resume for every application" },
      { title: "Expert Resume Writing", description: "Our professional team reviews & builds your resume from scratch" },
    ],
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/eVq6oJ49a5iG2I0b4r3AY2H",
  },
  {
    title: "IGNITE",
    subTitle: "250 Applications",
    description: "For senior professionals & executives",
    price: "QAR 729",
    oldPrice: "QAR 1,089",
    features: GULF_FEATURES_IGNITE,
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/28EeVf5de5iG1DWgoL3AY2I",
  },
  {
    title: "PROFESSIONAL",
    tag: "ECONOMICAL",
    subTitle: "500 Applications",
    description: "Best for mid-level professionals",
    price: "QAR 1,279",
    oldPrice: "QAR 1,639",
    inheritsFrom: "IGNITE",
    features: GULF_FEATURES_PROFESSIONAL,
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/8x2fZjfRS5iGdmE8Wj3AY2J",
  },
  {
    title: "EXECUTIVE",
    tag: "MOST POPULAR",
    subTitle: "1200 Applications",
    description: "For new grads & early professionals",
    price: "QAR 2,189",
    oldPrice: "QAR 2,549",
    inheritsFrom: "PROFESSIONAL",
    features: GULF_FEATURES_EXECUTIVE,
    addOn: true,
    highlight: true,
    paymentLink: "https://buy.stripe.com/28E00lfRS8uS1DW5K73AY2K",
  },
];

/** KWD — Kuwaiti Dinar (1 USD ≈ 0.307 KWD) */
export const kwdPricingPlans: PricingPlan[] = [
  {
    title: "PRIME",
    subTitle: "160 Applications",
    description: "Entry plan to start your job search",
    price: "KWD 31",
    oldPrice: "KWD 49",
    features: [
      { title: "No Time Constraint", description: "Until your applications are completed" },
      { title: "We Find Jobs", description: "We find & apply to jobs for you" },
      { title: "AI Custom Resumes", description: "Tailored resume for every application" },
      { title: "Expert Resume Writing", description: "Our professional team reviews & builds your resume from scratch" },
    ],
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/5kQ9AV6hi9yWfuMc8v3AY2L",
  },
  {
    title: "IGNITE",
    subTitle: "250 Applications",
    description: "For senior professionals & executives",
    price: "KWD 62",
    oldPrice: "KWD 92",
    features: GULF_FEATURES_IGNITE,
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/aFa3cxbBCcL896o7Sf3AY2M",
  },
  {
    title: "PROFESSIONAL",
    tag: "ECONOMICAL",
    subTitle: "500 Applications",
    description: "Best for mid-level professionals",
    price: "KWD 109",
    oldPrice: "KWD 139",
    inheritsFrom: "IGNITE",
    features: GULF_FEATURES_PROFESSIONAL,
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/bJe4gB49aeTg96ofkH3AY2N",
  },
  {
    title: "EXECUTIVE",
    tag: "MOST POPULAR",
    subTitle: "1200 Applications",
    description: "For new grads & early professionals",
    price: "KWD 187",
    oldPrice: "KWD 215",
    inheritsFrom: "PROFESSIONAL",
    features: GULF_FEATURES_EXECUTIVE,
    addOn: true,
    highlight: true,
    paymentLink: "https://buy.stripe.com/bJe3cxbBCh1ogyQ8Wj3AY2O",
  },
];

/** BHD — Bahraini Dinar (1 USD ≈ 0.376 BHD) */
export const bhdPricingPlans: PricingPlan[] = [
  {
    title: "PRIME",
    subTitle: "160 Applications",
    description: "Entry plan to start your job search",
    price: "BHD 38",
    oldPrice: "BHD 60",
    features: [
      { title: "No Time Constraint", description: "Until your applications are completed" },
      { title: "We Find Jobs", description: "We find & apply to jobs for you" },
      { title: "AI Custom Resumes", description: "Tailored resume for every application" },
      { title: "Expert Resume Writing", description: "Our professional team reviews & builds your resume from scratch" },
    ],
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/00w5kFcFGcL83M41tR3AY2P",
  },
  {
    title: "IGNITE",
    subTitle: "250 Applications",
    description: "For senior professionals & executives",
    price: "BHD 75",
    oldPrice: "BHD 113",
    features: GULF_FEATURES_IGNITE,
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/14A14pdJK26u2I0goL3AY2Q",
  },
  {
    title: "PROFESSIONAL",
    tag: "ECONOMICAL",
    subTitle: "500 Applications",
    description: "Best for mid-level professionals",
    price: "BHD 132",
    oldPrice: "BHD 169",
    inheritsFrom: "IGNITE",
    features: GULF_FEATURES_PROFESSIONAL,
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/eVq8wR7lm12qbewegD3AY2R",
  },
  {
    title: "EXECUTIVE",
    tag: "MOST POPULAR",
    subTitle: "1200 Applications",
    description: "For new grads & early professionals",
    price: "BHD 227",
    oldPrice: "BHD 263",
    inheritsFrom: "PROFESSIONAL",
    features: GULF_FEATURES_EXECUTIVE,
    addOn: true,
    highlight: true,
    paymentLink: "https://buy.stripe.com/fZu3cxfRS12qfuM0pN3AY2S",
  },
];

/** OMR — Omani Rial (1 USD ≈ 0.385 OMR) */
export const omrPricingPlans: PricingPlan[] = [
  {
    title: "PRIME",
    subTitle: "160 Applications",
    description: "Entry plan to start your job search",
    price: "OMR 38",
    oldPrice: "OMR 61",
    features: [
      { title: "No Time Constraint", description: "Until your applications are completed" },
      { title: "We Find Jobs", description: "We find & apply to jobs for you" },
      { title: "AI Custom Resumes", description: "Tailored resume for every application" },
      { title: "Expert Resume Writing", description: "Our professional team reviews & builds your resume from scratch" },
    ],
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/28EcN7gVW9yWaas5K73AY2T",
  },
  {
    title: "IGNITE",
    subTitle: "250 Applications",
    description: "For senior professionals & executives",
    price: "OMR 77",
    oldPrice: "OMR 115",
    features: GULF_FEATURES_IGNITE,
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/7sY4gBeNO3ayaas2xV3AY2U",
  },
  {
    title: "PROFESSIONAL",
    tag: "ECONOMICAL",
    subTitle: "500 Applications",
    description: "Best for mid-level professionals",
    price: "OMR 135",
    oldPrice: "OMR 173",
    inheritsFrom: "IGNITE",
    features: GULF_FEATURES_PROFESSIONAL,
    addOn: true,
    highlight: false,
    paymentLink: "https://buy.stripe.com/aFa3cxdJKfXk1DWc8v3AY2V",
  },
  {
    title: "EXECUTIVE",
    tag: "MOST POPULAR",
    subTitle: "1200 Applications",
    description: "For new grads & early professionals",
    price: "OMR 231",
    oldPrice: "OMR 269",
    inheritsFrom: "PROFESSIONAL",
    features: GULF_FEATURES_EXECUTIVE,
    addOn: true,
    highlight: true,
    paymentLink: "https://buy.stripe.com/3cI9AV2127qO0zSc8v3AY2W",
  },
];

export const australiaPricingPlans: PricingPlan[] = [
  {
    title: "IGNITE",
    subTitle: "250 Applications",
    description: "For senior professionals & executives",
    price: "AUD$299",
    oldPrice: "AUD$399",
    features: [
      { title:"No Time Constraint", description: "Until your applications are completed" },
      { title:"We Find Jobs", description: "We find & apply to jobs for you" },
      { title:"AI Custom Resumes", description: "Tailored resume for every application" },
      { title:"Expert Resume Writing", description: "Our professional team reviews & builds your resume from scratch" },
    ],
    addOn: true,
    highlight: false,
    paymentLink: AU_STRIPE_LINKS.IGNITE,
  },
  {
    title: "PROFESSIONAL",
    tag: "BEST VALUE",
    subTitle: "500 Applications",
    description: "Best for mid-level professionals",
    price: "AUD$549",
    oldPrice: "AUD$699",
    inheritsFrom: "IGNITE",
    features: [
      { title:"No Time Constraint", description: "Until your applications are completed" },
      { title:"We Find Jobs", description: "We find & apply to jobs for you" },
      { title:"LinkedIn Makeover", description: "Let recruiters come to you" },
      { title:"Interview Prep Material", description: "Resources to help you ace interviews" },
    ],
    addOn: true,
    highlight: false,
    paymentLink: AU_STRIPE_LINKS.PROFESSIONAL,
  },
  {
    title: "EXECUTIVE",
    tag: "MOST POPULAR",
    subTitle: "1200 Applications",
    description: "For new grads & early professionals",
    price: "AUD$899",
    oldPrice: "AUD$1,099",
    inheritsFrom: "PROFESSIONAL",
    features: [
      { title:"1 Cover Letter", description: "1 cover letter used for all applications" },
      { title:"Emailing Recruiters", description: "We personally reach out to recruiters for you" },
      { title:"Portfolio Website", description: "We build a personal site to showcase your projects, skills & achievements" },
    ],
    addOn: true,
    highlight: true,
    paymentLink: AU_STRIPE_LINKS.EXECUTIVE,
  },
];
