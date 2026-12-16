"use client";

import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";
import Navbar from "@/src/components/navbar/navbar";
import Footer from "@/src/components/footer/footer";
import { trackButtonClick, trackSignupIntent } from "@/src/utils/PostHogTracking";
import { GTagUTM } from "@/src/utils/GTagUTM";
import { useGeoBypass } from "@/src/utils/useGeoBypass";
import {
  FaArrowRight,
  FaChartLine,
  FaCheck,
  FaCrosshairs,
  FaExchangeAlt,
  FaFileAlt,
  FaGlobe,
  FaGraduationCap,
  FaPaperPlane,
  FaPlus,
  FaSearch,
  FaTimes,
  FaUserClock,
} from "react-icons/fa";
import faqStyles from "@/src/components/homePageFAQ/homePageFAQ.module.css";
import { localizeHref, stripLocalePrefix } from "@/src/utils/locale";

const stats = [
  { value: "1,200+", label: "Applications Automated" },
  { value: "75%", label: "ATS Pass Rate" },
  { value: "24/7", label: "Active Monitoring" },
  { value: "3x", label: "Faster Response" },
];

const features = [
  {
    icon: <FaSearch className="h-5 w-5" />,
    title: "Find Matching Jobs",
    desc: "FlashFire continuously searches for relevant jobs based on your experience, skills, preferred locations, and career goals.",
  },
  {
    icon: <FaFileAlt className="h-5 w-5" />,
    title: "Optimize Every Application",
    desc: "Your resume is tailored with relevant keywords and ATS-friendly improvements before applications are submitted.",
  },
  {
    icon: <FaPaperPlane className="h-5 w-5" />,
    title: "Apply Automatically",
    desc: "FlashFire submits applications consistently throughout the week so you never miss relevant opportunities.",
  },
  {
    icon: <FaChartLine className="h-5 w-5" />,
    title: "Track Progress",
    desc: "Monitor applications, interview updates, recruiter responses, and overall job search performance from one dashboard.",
  },
];

const audienceGroups = [
  {
    title: "Active Job Seekers",
    desc: "Applying regularly but struggling to keep up with hundreds of opportunities.",
    icon: <FaSearch className="h-5 w-5" />,
  },
  {
    title: "Busy Professionals",
    desc: "Don't have hours every day to search and apply.",
    icon: <FaUserClock className="h-5 w-5" />,
  },
  {
    title: "ATS-Rejected Candidates",
    desc: "Need better keyword optimization to pass ATS screening.",
    icon: <FaCrosshairs className="h-5 w-5" />,
  },
  {
    title: "Career Switchers",
    desc: "Applying across industries and roles.",
    icon: <FaExchangeAlt className="h-5 w-5" />,
  },
  {
    title: "International Applicants",
    desc: "Need consistent, high-volume applications in competitive markets.",
    icon: <FaGlobe className="h-5 w-5" />,
  },
  {
    title: "Fresh Graduates",
    desc: "Applying to many entry-level opportunities with limited experience.",
    icon: <FaGraduationCap className="h-5 w-5" />,
  },
];

const comparisonData = [
  {
    title: "Application Process",
    caption:
      "Manual: Searching, tailoring, applying one by one | FlashFire: Automatically finds and submits high-quality applications",
  },
  {
    title: "Resume Optimization",
    caption:
      "Manual: Same resume for every application | FlashFire: Tailors resumes with ATS-friendly keywords",
  },
  {
    title: "Time Saved",
    caption: "Manual: 3-5 hours daily | FlashFire: Minutes to review, AI handles the rest",
  },
  {
    title: "Application Volume",
    caption:
      "Manual: 10-20 applications weekly | FlashFire: 100+ targeted applications every week",
  },
  {
    title: "Tracking",
    caption:
      "Manual: Messy spreadsheets | FlashFire: Centralized dashboard with application tracking",
  },
  {
    title: "Interview Opportunities",
    caption:
      "Manual: Inconsistent | FlashFire: Higher application consistency leads to more interview opportunities",
  },
];

function splitCaption(caption: string): [string, string] {
  const [manual = "", flashfire = ""] = caption.split(" | ");
  return [
    manual.replace(/^Manual:\s*/, ""),
    flashfire.replace(/^FlashFire:\s*/, ""),
  ];
}

const problemSolutionPairs = [
  {
    problem: "Misses early applications",
    detail: "Hundreds of candidates can apply within hours of a role going live.",
    solution: "Applies quickly after jobs are posted",
    result: "FlashFire applies as soon as new roles go live, keeping you ahead of the crowd.",
  },
  {
    problem: "Time-consuming",
    detail: "Searching, tailoring, and applying manually eats hours every day.",
    solution: "Saves hours every week",
    result: "FlashFire automates repetitive tasks so you get your time back.",
  },
  {
    problem: "Same resume everywhere",
    detail: "Using one resume for every role limits your chances with ATS.",
    solution: "ATS-optimized applications",
    result: "FlashFire tailors your resume with relevant keywords for each job.",
  },
  {
    problem: "Difficult to stay consistent",
    detail: "Manual applications often slow down or stop altogether over time.",
    solution: "Automated daily applications",
    result: "FlashFire keeps applying consistently, day after day.",
  },
  {
    problem: "Hard to track progress",
    detail: "Spreadsheets make it difficult to see what's working.",
    solution: "Central dashboard and analytics",
    result: "FlashFire gives you one dashboard to track every application and outcome.",
  },
];

const jobAutomationFAQs = [
  {
    question: "What is job application automation and how can it help me apply to more jobs?",
    answer:
      " Job application automation uses AI to apply to jobs automatically on your behalf. Flashfire's job application automation tool helps you automate job applications, tailor resumes for ATS systems, and apply faster than manual job searches.",
  },
  {
    question: "How does automating job applications increase my chances of landing interviews?",
    answer:
      " Automating job applications ensures speed, consistency, and keyword optimization. Flashfire's AI job application tool submits ATS-optimized applications instantly, improving visibility and interview conversion rates.",
  },
  {
    question: "Can job application automation help me land my dream job faster?",
    answer:
      " By applying to high-fit roles consistently and quickly, you're more likely to land interviews and offers in less time.",
  },
  {
    question: "How do I optimise my LinkedIn profile to improve automated job application results?",
    answer:
      " Make sure your profile matches your target job title, keywords, and skills. FlashFire's team also does this manually for you.",
  },
  {
    question: "What is an ATS resume, and why is it important for automated job applications?",
    answer:
      " An ATS resume is optimized to pass recruiter filters and software systems, which improves shortlisting odds. FlashFire tailors yours for each job.",
  },
  {
    question: "How does AI for job search integrate with job application automation tools?",
    answer:
      " Our AI scans job descriptions, extracts key requirements, and inserts them into your resume before our team submits each application.",
  },
  {
    question: "Does FlashFireJobs act as an AI job board with built-in automation features?",
    answer:
      " It combines AI resume matching + human-powered application submission, unlike traditional job boards.",
  },
  {
    question: "What are the best practices for job application automation to avoid common pitfalls?",
    answer:
      " Avoid mass-blind applications. Instead, target fresh, relevant roles with optimized resumes - which FlashFire does manually for each job.",
  },
  {
    question: "Can I customize applications while using automation?",
    answer:
      "Yes. Flashfire combines automated job applications with role-specific customization, ensuring every application is optimized without manual effort.",
  },
  {
    question: "How does automating job applications work with AI-powered job matching and alerts?",
    answer:
      " We use AI to match jobs based on your preferences, optimize your resume, then apply - while keeping you updated via WhatsApp.",
  },
  {
    question: "What is AI job application automation?",
    answer:
      " AI job application automation uses artificial intelligence to find relevant job openings, tailor your resume for each role, and submit applications on your behalf, saving you hours of manual work every week.",
  },
  {
    question: "How does FlashFire automatically apply for jobs?",
    answer:
      " FlashFire matches your profile with relevant job postings, optimizes your resume for each role, and submits the application for you, keeping you updated every step of the way.",
  },
  {
    question: "Is job application automation safe?",
    answer:
      " Yes. FlashFire only applies to genuine, relevant job openings using your real resume and profile details, and every application is reviewed for quality before it's sent.",
  },
  {
    question: "Can I review applications before they are submitted?",
    answer:
      " Yes, you can set your preferences upfront and review your resume and application details, so every submission reflects roles you actually want.",
  },
  {
    question: "How many jobs can FlashFire apply to each week?",
    answer:
      " FlashFire can submit 100+ targeted applications every week, depending on your job preferences and the number of matching roles available.",
  },
  {
    question: "Does FlashFire optimize my resume for every application?",
    answer:
      " Yes. FlashFire tailors your resume with relevant, ATS-friendly keywords for each job description before the application is submitted.",
  },
  {
    question: "Does FlashFire support LinkedIn Easy Apply jobs?",
    answer:
      " Yes, FlashFire supports LinkedIn Easy Apply roles along with applications on company career pages and other major job boards.",
  },
  {
    question: "Can I customize job preferences?",
    answer:
      " Yes, you can set preferences like job title, location, experience level, and industry, and FlashFire will apply only to roles that match your criteria.",
  },
  {
    question: "How does FlashFire improve interview chances?",
    answer:
      " By applying earlier, more consistently, and with ATS-optimized resumes, FlashFire increases your visibility to recruiters and improves your chances of getting interview calls.",
  },
  {
    question: "Can FlashFire help fresh graduates find jobs?",
    answer:
      " Yes, FlashFire helps fresh graduates apply to a high volume of entry-level opportunities while optimizing resumes to stand out with limited experience.",
  },
  {
    question: "Is FlashFire suitable for experienced professionals?",
    answer:
      " Yes, FlashFire works for professionals at every level, tailoring applications to highlight relevant experience and achievements for each role.",
  },
  {
    question: "How is FlashFire different from other AI job application tools?",
    answer:
      " FlashFire combines AI-powered automation with resume optimization and human oversight, ensuring every application is both fast and high-quality, not just mass-submitted.",
  },
];

export default function JobApplicationAutomationPage() {
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);

  const router = useRouter();
  const pathname = usePathname();
  const { getButtonProps } = useGeoBypass({ onBypass: () => {} });

  const handleFaqToggle = (index: number) =>
    setActiveFaqIndex(activeFaqIndex === index ? null : index);

  const handleGetMeInterview = () => {
    try {
      const utmSource =
        typeof window !== "undefined" && window.localStorage
          ? localStorage.getItem("utm_source") || "WEBSITE"
          : "WEBSITE";
      const utmMedium =
        typeof window !== "undefined" && window.localStorage
          ? localStorage.getItem("utm_medium") || "Job_Automation_Page"
          : "Job_Automation_Page";
      try {
        GTagUTM({
          eventName: "sign_up_click",
          label: "Job_Automation_Get_Me_Interview_Button",
          utmParams: {
            utm_source: utmSource,
            utm_medium: utmMedium,
            utm_campaign:
              typeof window !== "undefined" && window.localStorage
                ? localStorage.getItem("utm_campaign") || "Website"
                : "Website",
          },
        });
      } catch (gtagError) {
        console.warn("GTagUTM error:", gtagError);
      }
      try {
        trackButtonClick("Get Me Interview", "job_automation_cta", "cta", {
          button_location: "job_automation_hero_section",
          section: "job_automation_hero",
        });
        trackSignupIntent("job_automation_cta", {
          signup_source: "job_automation_hero_button",
          funnel_stage: "signup_intent",
        });
      } catch (trackError) {
        console.warn("Tracking error:", trackError);
      }

      const currentPath =
        pathname || (typeof window !== "undefined" ? window.location.pathname : "");
      const normalizedPath = currentPath.split("?")[0];
      const isAlreadyOnGetMeInterview =
        stripLocalePrefix(normalizedPath) === "/get-me-interview";
      const isOnJobAutomationPage =
        stripLocalePrefix(normalizedPath) === "/job-application-automation" ||
        stripLocalePrefix(normalizedPath) === "/features/job-automation" ||
        stripLocalePrefix(normalizedPath) === "/features/automated-job-applications";

      if (isAlreadyOnGetMeInterview) {
        const currentScrollY = typeof window !== "undefined" ? window.scrollY : 0;
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("showStrategyCallCard"));
        }
        requestAnimationFrame(() =>
          window.scrollTo({ top: currentScrollY, behavior: "instant" })
        );
        return;
      }
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("showStrategyCallCard"));
      }
      if (isOnJobAutomationPage) {
        const currentScrollY = typeof window !== "undefined" ? window.scrollY : 0;
        if (typeof window !== "undefined") {
          window.history.pushState(
            {},
            "",
            localizeHref("/get-me-interview", normalizedPath)
          );
        }
        requestAnimationFrame(() =>
          window.scrollTo({ top: currentScrollY, behavior: "instant" })
        );
        return;
      }
      if (typeof window !== "undefined") {
        sessionStorage.setItem("preserveScrollPosition", window.scrollY.toString());
        window.history.pushState({}, "", "/get-me-interview");
      }
      router.push("/get-me-interview");
    } catch (error) {
      console.warn("Error in Get Me Interview handler:", error);
    }
  };

  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Automated Job Applications",
    image: "https://pub-4518f8276e4445ffb4ae9629e58c26af.r2.dev/job-automation.png",
    description:
      "Automated job applications powered by AI help you apply faster, target the right roles, and get interview calls sooner with FlashfireJobs. Check out now",
    brand: { "@type": "Brand", name: "FlashFire" },
    offers: {
      "@type": "Offer",
      url: "https://www.flashfirejobs.com/features/automated-job-applications",
      priceCurrency: "USD",
      price: "0",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "95",
    },
  };

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Flashfire Automated Job Applications",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://www.flashfirejobs.com/features/automated-job-applications",
    description: "Automated job applications powered by AI help you apply faster, target the right roles, and get interview calls sooner.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", ratingCount: "95" },
  };

  const faqSchemaAutomation = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: jobAutomationFAQs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.flashfirejobs.com" },
      { "@type": "ListItem", position: 2, name: "Features", item: "https://www.flashfirejobs.com/feature" },
      { "@type": "ListItem", position: 3, name: "Automated Job Applications", item: "https://www.flashfirejobs.com/features/automated-job-applications" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchemaAutomation) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />
      <main className="feature-sections min-h-screen text-[#0b0b0b] bg-[#fffefd] font-['Satoshi',sans-serif]">
        <section className="relative overflow-hidden bg-[#fffefd] px-5 pb-14 pt-14 sm:pb-24 sm:pt-24">
          <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-[#fff0e8] blur-3xl" />
          <div className="relative mx-auto grid max-w-[1180px] items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <h1 className="text-balance text-[2.25rem] font-bold leading-[1.04] tracking-[-0.045em] text-[#0b0b0b] min-[480px]:text-[2.8rem] md:text-[3.4rem] xl:text-[4rem]">
                Automate Your Job Applications{" "}
                <span className="text-[#ff5a1f]">&amp; Land More Interviews</span>
              </h1>
              <p className="mt-6 max-w-[560px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                FlashFire automates your job search by finding relevant jobs,
                optimizing applications for ATS, and submitting high-quality
                applications faster, helping you apply earlier, save time, and
                increase your chances of getting interview calls. We also send follow-up emails to recruiters on your behalf, so your application doesn&apos;t sit unread.
              </p>
              <button
                {...getButtonProps()}
                onClick={handleGetMeInterview}
                className="mt-8 inline-flex h-[56px] w-full min-w-[200px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#f05a20] px-9 text-[17px] font-medium text-white transition duration-200 hover:bg-[#dd4e16] sm:w-auto"
              >
                Get Me Interview <FaArrowRight className="h-4 w-4" />
              </button>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-[#0b0b0b]">
                {["100+ applications a week", "ATS-optimized resumes", "Recruiter follow-ups"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <FaCheck className="h-3 w-3 text-[#ff5a1f]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
              <div className="overflow-hidden rounded-[24px] border border-[#e9e2dc] bg-white shadow-[0_30px_70px_rgba(255,90,31,0.12)]">
                <div className="flex items-center justify-between border-b border-[#f3eeea] bg-[#fff7f3] px-5 py-3.5">
                  <p className="text-sm font-bold text-[#0b0b0b]">Application tracker</p>
                  <p className="text-xs font-semibold text-[#4a4a4a]">This week</p>
                </div>
                <div className="grid grid-cols-3 divide-x divide-[#f3eeea] border-b border-[#f3eeea]">
                  {[
                    { v: "112", l: "Applied" },
                    { v: "38", l: "Viewed" },
                    { v: "6", l: "Interviews" },
                  ].map((m) => (
                    <div key={m.l} className="px-5 py-4">
                      <p className="text-2xl font-bold tracking-[-0.02em] text-[#0b0b0b]">{m.v}</p>
                      <p className="text-xs font-semibold text-[#7b8191]">{m.l}</p>
                    </div>
                  ))}
                </div>
                {[
                  { role: "Senior Software Engineer", meta: "Remote - Full-time", status: "Interview", tone: "bg-[#e8f8ef] text-[#15803d]" },
                  { role: "Product Manager", meta: "New York - Hybrid", status: "Viewed", tone: "bg-[#fff0e8] text-[#c2410c]" },
                  { role: "Data Analyst", meta: "Austin - On-site", status: "Applied", tone: "bg-[#f3f4f6] text-[#4a4a4a]" },
                  { role: "UX Designer", meta: "Remote - Contract", status: "Applied", tone: "bg-[#f3f4f6] text-[#4a4a4a]" },
                ].map((job) => (
                  <div
                    key={job.role}
                    className="flex items-center justify-between gap-4 border-b border-[#f3eeea] px-5 py-4 last:border-b-0"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#0b0b0b]">{job.role}</p>
                      <p className="text-xs font-medium text-[#7b8191]">{job.meta}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${job.tone}`}>
                      {job.status}
                    </span>
                  </div>
                ))}
              </div>
              <div className="absolute -bottom-5 left-4 hidden rounded-2xl border border-[#e9e2dc] bg-white px-4 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.08)] sm:block lg:-left-8">
                <p className="text-xs font-semibold text-[#7b8191]">Time saved this week</p>
                <p className="text-lg font-bold text-[#0b0b0b]">18 hours</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#fffefd] px-5 py-14 sm:py-20">
          <div className="mx-auto grid max-w-[1000px] grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-[#fff7f3] px-5 py-7 text-center sm:py-9"
              >
                <p className="text-[32px] font-bold leading-none tracking-[-0.03em] text-[#ff5a1f] sm:text-[42px]">
                  {stat.value}
                </p>
                <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.1em] text-[#4a4a4a]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="mx-auto max-w-[720px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                How FlashFire Automates Your Job Search in 4 Simple Steps
              </h2>
              <p className="mx-auto mt-5 max-w-[600px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                From finding matching jobs to submitting optimized applications, FlashFire automates repetitive tasks so you can spend more time preparing for interviews.
              </p>
            </div>
            <div className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group flex h-full flex-col rounded-[24px] border border-[#f3eeea] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#ffd2bd] hover:shadow-[0_18px_40px_rgba(255,90,31,0.10)]"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#fff0e8] text-[#ff5a1f] transition-colors group-hover:bg-[#ff5a1f] group-hover:text-white">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold leading-tight text-[#0b0b0b]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-6 text-[#4a4a4a]">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-[900px]">
            <div className="mx-auto max-w-[720px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Why Job Seekers Choose FlashFire Over Manual Applications
              </h2>
              <p className="mx-auto mt-5 max-w-[600px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Manual applications consume hours every week. FlashFire helps you apply earlier, more consistently, and more strategically.
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-[24px] border border-[#e9e2dc] bg-white sm:mt-16">
              <div className="hidden grid-cols-[1.1fr_1fr_1fr] text-xs font-bold uppercase tracking-[0.1em] sm:grid">
                <span className="px-6 py-4" />
                <span className="px-6 py-4 text-[#7b8191]">Manual</span>
                <span className="bg-[#ff5a1f] px-6 py-4 text-white">FlashFire</span>
              </div>
              {comparisonData.map((item) => {
                const [manual, flashfire] = splitCaption(item.caption);
                return (
                  <div
                    key={item.title}
                    className="grid border-t border-[#f3eeea] first:border-t-0 sm:grid-cols-[1.1fr_1fr_1fr]"
                  >
                    <p className="px-6 pt-5 text-base font-bold text-[#0b0b0b] sm:py-5">{item.title}</p>
                    <p className="flex gap-2 px-6 py-2 text-sm font-medium leading-6 text-[#7b8191] sm:py-5">
                      <FaTimes className="mt-1.5 h-3 w-3 shrink-0 sm:hidden" />
                      {manual}
                    </p>
                    <p className="flex gap-2 bg-[#fff7f3] px-6 py-3 text-sm font-semibold leading-6 text-[#0b0b0b] sm:py-5">
                      <FaCheck className="mt-1.5 h-3 w-3 shrink-0 text-[#ff5a1f]" />
                      {flashfire}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="mx-auto max-w-[720px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Who Benefits From Job Application Automation?
              </h2>
              <p className="mx-auto mt-5 max-w-[600px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Whether you&apos;re applying every day or struggling to stay consistent, FlashFire helps automate repetitive work so you can focus on interviews instead.
              </p>
            </div>
            <div className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
              {audienceGroups.map((group) => (
                <div
                  key={group.title}
                  className="flex items-start gap-4 rounded-[24px] border border-[#f3eeea] bg-[#fff7f3] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(255,90,31,0.10)] sm:p-7"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#ff5a1f]">
                    {group.icon}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[#0b0b0b]">{group.title}</h3>
                    <p className="mt-2 text-sm font-medium leading-6 text-[#4a4a4a]">
                      {group.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#fffefd] px-5 py-14 sm:py-24">
          <div className="mx-auto max-w-[960px]">
            <div className="mx-auto max-w-[720px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Why Modern Job Search Needs Automation
              </h2>
              <p className="mx-auto mt-5 max-w-[600px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Finding the right job today isn&apos;t just about qualifications.
                Speed, consistency, and optimized applications make all the
                difference.
              </p>
            </div>

            <div className="mt-12 space-y-4 sm:mt-16">
              {problemSolutionPairs.map((item) => (
                <div
                  key={item.problem}
                  className="grid overflow-hidden rounded-[24px] border border-[#e9e2dc] bg-white md:grid-cols-2"
                >
                  <div className="p-6 sm:p-7">
                    <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#7b8191]">
                      The problem
                    </p>
                    <h3 className="text-lg font-bold leading-snug text-[#0b0b0b]">
                      {item.problem}
                    </h3>
                    <p className="mt-2 text-sm font-medium leading-6 text-[#4a4a4a]">
                      {item.detail}
                    </p>
                  </div>
                  <div className="bg-[#fff7f3] p-6 sm:p-7 md:border-l md:border-[#f3eeea]">
                    <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#ff5a1f]">
                      <FaCheck className="h-3 w-3" /> With FlashFire
                    </p>
                    <h3 className="text-lg font-bold leading-snug text-[#0b0b0b]">
                      {item.solution}
                    </h3>
                    <p className="mt-2 text-sm font-medium leading-6 text-[#4a4a4a]">
                      {item.result}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className={faqStyles.faqSection}>
          <div id="faq-header" className={faqStyles.header}>
            <h2>FAQs About AI Job Application Automation</h2>
            <p>
              We get it, job application automation can sound complex. Here&apos;s
              everything explained, plain and simple.
            </p>
          </div>

          <div className={faqStyles.faqContainer}>
            {jobAutomationFAQs.map((faq, index) => (
              <div
                key={faq.question}
                className={`${faqStyles.faqItem} ${
                  activeFaqIndex === index ? faqStyles.active : ""
                }`}
              >
                <button
                  className={faqStyles.faqQuestion}
                  onClick={() => handleFaqToggle(index)}
                >
                  <span>{faq.question}</span>
                  <span className={faqStyles.icon}>
                    {activeFaqIndex === index ? <FaTimes /> : <FaPlus />}
                  </span>
                </button>
                {activeFaqIndex === index && (
                  <div className={faqStyles.faqAnswer}>
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
