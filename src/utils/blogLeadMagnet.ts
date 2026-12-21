// Picks the sidebar lead magnet for a blog post. The card design is fixed; only the
// tool changes. Choice is deterministic: the same post always gets the same tool, and
// it comes from what the post is about, not from a random draw.

export type LeadMagnet = {
  id: string;
  href: string;
  title: string;
  blurb: string;
  cta: string;
};

type Tool = LeadMagnet & {
  /** Matched against the post title, slug, category and tags. Each hit adds `weight`. */
  match: { re: RegExp; weight: number }[];
};

const TOOLS: Tool[] = [
  {
    id: "ats-check",
    href: "/ats-score-checker",
    title: "Free ATS Resume Check",
    blurb: "See how your resume scores against applicant tracking systems before you apply.",
    cta: "Check my resume",
    match: [
      { re: /\bats\b|keyword|applicant tracking/, weight: 6 },
      { re: /resume|\bcv\b/, weight: 2 },
    ],
  },
  {
    id: "resume-builder",
    href: "/ai-resume-builder",
    title: "AI Resume Builder",
    blurb: "Turn your experience into a clean, role-specific resume in minutes.",
    cta: "Build my resume",
    match: [
      { re: /resume|\bcv\b/, weight: 3 },
      { re: /template|format|bullet|summary|skills|projects|certification|list on|how many jobs|headline/, weight: 3 },
    ],
  },
  {
    id: "interview-buddy",
    href: "/interview-buddy",
    title: "Interview Buddy",
    blurb: "Practice the real questions for this role with an AI interviewer and get feedback.",
    cta: "Practice with Interview Buddy",
    match: [
      { re: /interview/, weight: 3 },
      { re: /process|round|panel|group|case|take home|assignment|phone screen|video|second|final|mock|prepar/, weight: 3 },
    ],
  },
  {
    id: "interview-answers",
    href: "/ai-interview-answer-generator",
    title: "AI Interview Answer Generator",
    blurb: "Get a structured, role-specific answer to any interview question in seconds.",
    cta: "Generate my answer",
    match: [
      { re: /interview/, weight: 3 },
      { re: /question|answer|behavioral|sample/, weight: 5 },
    ],
  },
  {
    id: "follow-up",
    href: "/ai-follow-up-email-generator",
    title: "AI Follow-Up Emails",
    blurb: "Write a sharp follow-up or thank-you email in seconds, matched to the stage you are in.",
    cta: "Write my email",
    match: [
      { re: /follow[- ]?up|thank[- ]?you|reply|email|acceptance|rejection|respond|letter|invitation/, weight: 7 },
    ],
  },
  {
    id: "career-advisor",
    href: "/career-advisor",
    title: "Career Advisor",
    blurb: "Get a clear next step for your job search from an AI advisor that knows your background.",
    cta: "Talk to Career Advisor",
    match: [
      { re: /laid off|layoff|fired|career change|switch|after being|what to do|visa|h-?1b|grace period|over 40|women|moms/, weight: 6 },
      { re: /career|advice|plan/, weight: 2 },
    ],
  },
  {
    id: "career-assessment",
    href: "/ai-career-assessment-skill-gap-analysis",
    title: "AI Career Assessment",
    blurb: "Find your skill gaps for the roles you want and what to learn first.",
    cta: "Assess my skills",
    match: [
      { re: /skill|certification|pmp|learn|gap|engineer|developer|analyst|manager|scrum|devops|cybersecurity|data|machine learning/, weight: 3 },
    ],
  },
  {
    id: "copilot",
    href: "/AI-copilot",
    title: "AI Copilot",
    blurb: "Let AI fill in applications for you across job boards while you focus on interviews.",
    cta: "Try AI Copilot",
    match: [
      { re: /apply|application|automat|how many jobs|get a job|hire someone|worth it|best jobs/, weight: 4 },
    ],
  },
  {
    id: "job-matching",
    href: "/ai-job-matching-platform",
    title: "AI Job Matching",
    blurb: "Match your resume to openings that fit your skills and level, ranked by fit.",
    cta: "Find matching jobs",
    match: [
      { re: /job search|find jobs|jobs for|best jobs|work from home|ziprecruiter|glassdoor|linkedin job|job description|job board/, weight: 5 },
    ],
  },
  {
    id: "job-alerts",
    href: "/ai-job-alerts",
    title: "AI Job Alerts",
    blurb: "Get new roles that fit your profile the moment they are posted.",
    cta: "Set up job alerts",
    match: [
      { re: /alert|job board|ziprecruiter|glassdoor|linkedin job|new jobs|job description/, weight: 5 },
    ],
  },
  {
    id: "tracker",
    href: "/job-application-status-tracker",
    title: "Job Status Tracker",
    blurb: "Keep every application, stage and follow-up in one place.",
    cta: "Track my applications",
    match: [
      { re: /track|organi[sz]e|status|timeline|how long|hear back|process/, weight: 3 },
    ],
  },
  {
    id: "freshers",
    href: "/ai-job-search-platform-for-freshers",
    title: "AI Job Search for Freshers",
    blurb: "Entry-level roles matched to your degree, skills and projects.",
    cta: "Find fresher jobs",
    match: [
      { re: /fresher|entry[- ]level|graduate|student|intern|first job|no experience|projects for resume|new grad/, weight: 8 },
    ],
  },
  {
    id: "remote",
    href: "/ai-remote-job-search-platform",
    title: "AI Remote Job Search",
    blurb: "Find remote roles that match your skills and time zone.",
    cta: "Find remote jobs",
    match: [
      { re: /remote|work from home|wfh|netflix|paid to/, weight: 8 },
    ],
  },
  {
    id: "salary-calculator",
    href: "/salary-calculator",
    title: "Salary Calculator",
    blurb: "Convert any pay rate to hourly, weekly, monthly and yearly in one place.",
    cta: "Calculate my salary",
    match: [
      { re: /salary|pay\b|compensation|offer|negotiat|start date|signing bonus|raise/, weight: 4 },
    ],
  },
  {
    id: "gross-pay",
    href: "/gross-pay-calculator",
    title: "Gross Pay Calculator",
    blurb: "See your pay before tax and deductions for any hours or salary.",
    cta: "Calculate gross pay",
    match: [{ re: /gross|bonus|overtime|signing bonus/, weight: 6 }],
  },
  {
    id: "take-home",
    href: "/take-home-pay-calculator",
    title: "Take Home Pay Calculator",
    blurb: "Find out what an offer really puts in your account after tax.",
    cta: "Calculate take-home pay",
    match: [{ re: /take[- ]home|net pay|offer|negotiat|job offer|accept/, weight: 5 }],
  },
  {
    id: "hourly-to-salary",
    href: "/hourly-to-salary-calculator",
    title: "Hourly to Salary Calculator",
    blurb: "Turn an hourly rate into an annual salary, or the other way round.",
    cta: "Convert my rate",
    match: [{ re: /hourly|per hour|contract|freelance|part[- ]time/, weight: 7 }],
  },
  {
    id: "after-tax",
    href: "/after-tax-income-calculator",
    title: "After Tax Income Calculator",
    blurb: "Estimate your income after federal and state tax before you accept.",
    cta: "Calculate after-tax income",
    match: [{ re: /after tax|tax|h-?1b.*(fee|cost)|fees/, weight: 6 }],
  },
  {
    id: "salary-comparison",
    href: "/salary-comparison",
    title: "Salary Comparison",
    blurb: "Compare two offers or two cities side by side before you decide.",
    cta: "Compare salaries",
    match: [{ re: /offer|negotiat|multiple|compare|start date|acceptance/, weight: 4 }],
  },
  {
    id: "salary-estimator",
    href: "/salary-estimator",
    title: "Salary Estimator",
    blurb: "See what your role is likely to pay for your level and location.",
    cta: "Estimate my salary",
    match: [{ re: /salary|negotiat|worth|pay\b|how much/, weight: 4 }],
  },
];

// Used when nothing in the post matches. Broad tools, one per post, picked by slug.
const FALLBACK_IDS = ["ats-check", "career-advisor", "copilot", "interview-buddy", "resume-builder", "job-matching"];

function hash(s: string): number {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function rank(text: string, slug: string): Tool | null {
  const scored = TOOLS.map((t) => ({
    t,
    score: t.match.reduce((n, m) => n + (m.re.test(text) ? m.weight : 0), 0),
  })).filter((x) => x.score > 0);
  if (scored.length === 0) return null;
  const best = Math.max(...scored.map((x) => x.score));
  // Close scorers share the slot, so related posts do not all get the same tool.
  const top = scored.filter((x) => x.score >= best - 1).sort((a, b) => a.t.id.localeCompare(b.t.id));
  return top[hash(slug) % top.length].t;
}

export function pickLeadMagnet(post: {
  slug?: string;
  title?: string;
  metaTitle?: string;
  category?: string;
  tags?: string[];
}): LeadMagnet {
  const slug = post.slug || "";
  // The title and slug say what the post is about. Tags and category are broad
  // ("Interview Tips", "Career Advice"), so they are only a second pass.
  const head = [post.title, post.metaTitle, slug.replace(/-/g, " ")].filter(Boolean).join(" ").toLowerCase();
  const tagText = [post.category, ...(post.tags || [])].filter(Boolean).join(" ").toLowerCase();

  const found = rank(head, slug) || rank(tagText, slug);
  if (found) return found;
  const id = FALLBACK_IDS[hash(slug) % FALLBACK_IDS.length];
  return TOOLS.find((t) => t.id === id) || TOOLS[0];
}
