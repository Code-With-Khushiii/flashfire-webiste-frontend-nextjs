"use client";

import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle,
  Globe,
  GraduationCap,
  Repeat,
  Send,
  Target,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { FaPlus, FaTimes } from "react-icons/fa";
import Navbar from "@/src/components/navbar/navbar";
import Footer from "@/src/components/footer/footer";
import faqStyles from "@/src/components/homePageFAQ/homePageFAQ.module.css";
import { GTagUTM } from "@/src/utils/GTagUTM";
import { trackButtonClick, trackSignupIntent } from "@/src/utils/PostHogTracking";
import { useGeoBypass } from "@/src/utils/useGeoBypass";
import { localizeHref, stripLocalePrefix } from "@/src/utils/locale";

export default function DashboardAnalyticsPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);
  const { getButtonProps } = useGeoBypass({
    onBypass: () => {
      // Bypass will be handled by the event listener.
    },
  });

  const dashboardAnalyticsFAQs = [
    {
      question: "What is job search analytics?",
      answer:
        "Job search analytics turns your application activity into measurable insights, showing you response rates, interview conversions, and which strategies are actually working.",
    },
    {
      question: "How does FlashFire track my job applications?",
      answer:
        "FlashFire automatically logs every application, interview, and recruiter interaction in one dashboard so you always have an up-to-date view of your job search.",
    },
    {
      question: "How can analytics improve my interview rate?",
      answer:
        "By showing which resumes, roles, and companies generate the most responses, analytics helps you focus your effort on what's actually converting into interviews.",
    },
    {
      question: "What metrics does FlashFire track?",
      answer:
        "FlashFire tracks jobs applied, response rates, interview rates, and performance across companies, roles, and resume versions.",
    },
    {
      question: "Can I measure response and interview rates?",
      answer:
        "Yes. FlashFire calculates your response and interview rates automatically as you log applications, so you can see your progress in real time.",
    },
    {
      question: "How does FlashFire compare with spreadsheets?",
      answer:
        "Unlike spreadsheets, FlashFire updates automatically, analyzes your results, and surfaces trends you'd otherwise have to calculate by hand.",
    },
    {
      question: "Can I track multiple resume versions?",
      answer:
        "Yes. You can track outcomes by resume version to see which one performs best for different roles and companies.",
    },
    {
      question: "Does FlashFire help identify the best-performing job applications?",
      answer:
        "FlashFire highlights which applications, companies, and job titles produce the strongest response and interview rates.",
    },
    {
      question: "Is job search analytics useful for fresh graduates?",
      answer:
        "Yes. Fresh graduates can use analytics to measure early application progress and quickly identify what improves their interview chances.",
    },
    {
      question: "Can international candidates track visa-friendly employers?",
      answer:
        "Yes. International candidates can monitor visa-friendly employers and compare outcomes to focus their search where it counts.",
    },
    {
      question: "How does FlashFire help improve my job search strategy?",
      answer:
        "FlashFire turns your application data into clear signals, helping you adjust targeting, resumes, and outreach based on what's actually working.",
    },
    {
      question: "Is my application data secure?",
      answer:
        "Yes. Your application and job search data is kept private and secure within your FlashFire account.",
    },
  ];

  const featureCards = [
    {
      title: "Track Application Activity",
      desc:
        "See how many jobs you've applied for, how many received responses, and where every application stands.",
      sampleTitle: "Applications",
      sample: [
        { label: "Applied", value: "128", width: 100 },
        { label: "Responses", value: "44", width: 34 },
        { label: "Interviews", value: "14", width: 11 },
      ],
    },
    {
      title: "Measure Interview Success",
      desc:
        "Understand which applications lead to interviews and identify the strategies that deliver better results.",
      sampleTitle: "Interview rate by resume",
      sample: [
        { label: "Resume C", value: "18%", width: 90 },
        { label: "Resume B", value: "11%", width: 55 },
        { label: "Resume A", value: "6%", width: 30 },
      ],
    },
    {
      title: "Discover Your Best Opportunities",
      desc: "Identify which companies, job titles, and industries respond best to your profile.",
      sampleTitle: "Response rate by role",
      sample: [
        { label: "Backend Engineer", value: "42%", width: 84 },
        { label: "Full Stack Developer", value: "31%", width: 62 },
        { label: "Data Analyst", value: "19%", width: 38 },
      ],
    },
  ];

  const benefitCards = [
    {
      title: "Track Applications",
      desc: "Keep every application, interview, and recruiter response organized in one dashboard.",
    },
    {
      title: "Identify Trends",
      desc: "Discover patterns across industries, companies, resume versions, and job titles.",
    },
    {
      title: "Improve Your Strategy",
      desc: "Learn which approaches generate interviews so you can focus on what works.",
    },
    {
      title: "Increase Interview Opportunities",
      desc: "Use insights from previous applications to continuously improve your job search.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Track Every Application",
      desc: "Monitor applications, interviews, recruiter conversations, and follow-ups in one place.",
    },
    {
      number: "02",
      title: "Analyze Your Results",
      desc: "See interview rates, response rates, and application performance across different companies and roles.",
    },
    {
      number: "03",
      title: "Identify What's Working",
      desc: "Discover which resumes, job titles, and industries generate the most interviews.",
    },
    {
      number: "04",
      title: "Optimize Your Strategy",
      desc: "Adjust your job search based on real performance data to improve future results.",
    },
  ];

  const audienceCards = [
    {
      title: "High-Volume Job Seekers",
      icon: Send,
      desc: "Track large numbers of applications without losing visibility.",
    },
    {
      title: "International Candidates",
      icon: Globe,
      desc: "Monitor visa-friendly employers and application outcomes.",
    },
    {
      title: "Career Growth Professionals",
      icon: TrendingUp,
      desc: "Understand which opportunities generate the strongest response.",
    },
    {
      title: "Fresh Graduates",
      icon: GraduationCap,
      desc: "Measure application progress and improve interview performance.",
    },
    {
      title: "Career Switchers",
      icon: Repeat,
      desc: "Compare results across industries and job titles.",
    },
    {
      title: "Data-Driven Job Seekers",
      icon: BarChart3,
      desc: "Use measurable insights to make smarter application decisions.",
    },
  ];

  const comparisonRows = [
    { spreadsheet: "Manual updates", flashfire: "Automatic tracking" },
    { spreadsheet: "Basic records", flashfire: "Performance insights" },
    { spreadsheet: "No interview analysis", flashfire: "Interview conversion tracking" },
    { spreadsheet: "Difficult to identify trends", flashfire: "Smart analytics" },
    { spreadsheet: "Separate notes", flashfire: "Everything in one dashboard" },
    { spreadsheet: "No optimization", flashfire: "Continuous improvement" },
  ];

  const problemRows = [
    { without: "Guess what works", withFlashfire: "Measure everything" },
    { without: "No performance insights", withFlashfire: "Clear application analytics" },
    { without: "Random improvements", withFlashfire: "Data-backed decisions" },
    { without: "Missed opportunities", withFlashfire: "Better optimization" },
    { without: "Manual tracking", withFlashfire: "Centralized dashboard" },
  ];

  const resultMetrics = ["Jobs Tracked", "Interview Rate", "Response Rate", "Strategy Improvements"];

  const designedFor = [
    {
      number: "01",
      title: "High-Volume Applicants",
      desc: "See which application sources, companies, and role types produce the strongest response rates.",
    },
    {
      number: "02",
      title: "International Candidates",
      desc: "Track visa-friendly companies, regions, and interview success patterns in one place.",
    },
    {
      number: "03",
      title: "Optimization-Focused Professionals",
      desc: "Use analytics to refine targeting, resume versions, and follow-up strategy.",
    },
    {
      number: "04",
      title: "Data-Driven Job Seekers",
      desc: "Replace guessing with clear signals about what converts and what does not.",
    },
  ];

  const handleFaqToggle = (index: number) => {
    setActiveFaqIndex(activeFaqIndex === index ? null : index);
  };

  const handleGetMeInterview = () => {
    try {
      const utmSource =
        typeof window !== "undefined" && window.localStorage
          ? localStorage.getItem("utm_source") || "WEBSITE"
          : "WEBSITE";
      const utmMedium =
        typeof window !== "undefined" && window.localStorage
          ? localStorage.getItem("utm_medium") || "Dashboard_Analytics_Page"
          : "Dashboard_Analytics_Page";

      try {
        GTagUTM({
          eventName: "sign_up_click",
          label: "Dashboard_Analytics_Get_Me_Interview_Button",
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
        trackButtonClick("Get Me Interview", "dashboard_analytics_cta", "cta", {
          button_location: "dashboard_analytics_hero_section",
          section: "dashboard_analytics_hero",
        });
        trackSignupIntent("dashboard_analytics_cta", {
          signup_source: "dashboard_analytics_hero_button",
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
      const isOnDashboardAnalyticsPage =
        stripLocalePrefix(normalizedPath) === "/features/dashboard-analytics";

      if (isAlreadyOnGetMeInterview) {
        const currentScrollY = typeof window !== "undefined" ? window.scrollY : 0;
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("showStrategyCallCard"));
        }
        requestAnimationFrame(() => window.scrollTo({ top: currentScrollY, behavior: "instant" }));
        return;
      }

      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("showStrategyCallCard"));
      }

      if (isOnDashboardAnalyticsPage) {
        const currentScrollY = typeof window !== "undefined" ? window.scrollY : 0;
        if (typeof window !== "undefined") {
          window.history.pushState(
            {},
            "",
            localizeHref("/get-me-interview", normalizedPath)
          );
        }
        requestAnimationFrame(() => window.scrollTo({ top: currentScrollY, behavior: "instant" }));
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

  const handleHowItWorks = () => {
    const section = document.getElementById("how-it-works");
    if (!section) return;
    const yOffset = -80;
    const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Flashfire Job Search Analytics Dashboard",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://www.flashfirejobs.com/features/dashboard-analytics",
    description: "Use FlashFire's job search analytics dashboard to track job applications, response rates, and interview conversions. Optimize your job search with data.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", ratingCount: "62" },
  };

  const faqSchemaDashboard = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dashboardAnalyticsFAQs.map((faq) => ({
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
      { "@type": "ListItem", position: 3, name: "Dashboard & Analytics", item: "https://www.flashfirejobs.com/features/dashboard-analytics" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchemaDashboard) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />
      <main className="feature-sections relative min-h-screen overflow-x-hidden text-[#0b0b0b] bg-[#fffefd] font-['Satoshi',sans-serif]">

        {/* ================= HERO: split layout with dashboard mockup ================= */}
        <section className="relative overflow-hidden bg-[#fffefd]">
          <div className="absolute inset-0 bg-gradient-to-br from-[#fff1ea] via-white to-[#fff7f3]" />
          <div className="relative mx-auto grid max-w-[1240px] gap-14 px-4 py-20 sm:py-28 lg:grid-cols-2 lg:items-center">
            <div className="max-w-[560px]">
              <span className="inline-flex min-h-[30px] items-center justify-center gap-2 rounded-full border border-[#f3eeea] bg-white px-4 py-1 text-center text-[11px] font-bold uppercase tracking-[0.08em] text-[#ff5a1f]">
                Job Search Analytics
              </span>
              <h1 className="mt-6 text-balance text-[2.25rem] font-bold leading-[1.05] tracking-[-0.045em] text-[#0b0b0b] min-[480px]:text-[2.8rem] xl:text-[3.5rem]">
                Track Your Job Search Performance in{" "}
                <span className="text-[#ff5a1f]">One Dashboard</span>
              </h1>
              <p className="mt-6 text-[17px] font-medium leading-8 text-[#4a4a4a]">
                FlashFire gives you a complete view of your job search by tracking applications,
                interviews, response rates, and recruiter activity so you can make smarter decisions
                and improve your interview chances.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <button
                  {...getButtonProps()}
                  onClick={handleGetMeInterview}
                  className="inline-flex h-[56px] w-full sm:w-auto min-w-0 sm:min-w-[200px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#f05a20] px-9 text-[17px] font-medium text-white transition duration-200 hover:bg-[#dd4e16]"
                >
                  Track My Job Search
                  <ArrowRight size={14} />
                </button>
                <button
                  type="button"
                  onClick={handleHowItWorks}
                  className="inline-flex h-[56px] w-full sm:w-auto items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#f3eeea] bg-white px-8 text-[15px] font-semibold text-[#0b0b0b] transition duration-200 hover:border-[#ffd2bd] hover:text-[#ff5a1f]"
                >
                  See How It Works
                </button>
              </div>
            </div>

            {/* Dashboard mockup card */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-[440px] overflow-hidden rounded-[24px] border border-[#f3eeea] bg-white">
                <div className="border-b border-[#f3eeea] px-6 py-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-base font-semibold text-black">Your Job Search — At a Glance</p>
                    <span className="text-xs font-semibold text-[#6b7280]">Example</span>
                  </div>
                  <p className="mt-1 text-sm text-[#4a4a4a]">Updated automatically as you apply.</p>
                </div>
                <div className="grid grid-cols-2 gap-4 border-b border-[#f3eeea] px-6 py-6">
                  {[
                    { label: "Applications", value: "128", icon: <Send size={16} /> },
                    { label: "Interviews", value: "14", icon: <Users size={16} /> },
                    { label: "Response Rate", value: "34%", icon: <TrendingUpIcon /> },
                    { label: "Interview Rate", value: "11%", icon: <Target size={16} /> },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-[24px] bg-[#fff7f3] p-4">
                      <div className="flex items-center gap-2 text-[#ff5a1f]">
                        {stat.icon}
                        <span className="text-[11px] font-bold uppercase tracking-wide">{stat.label}</span>
                      </div>
                      <p className="mt-2 text-2xl font-bold text-black">{stat.value}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-end gap-2 px-6 py-6">
                  {[40, 65, 50, 80, 60, 95, 70].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-[#ff5a1f] to-[#ff7a33]" style={{ height: `${h}px` }} />
                  ))}
                </div>
                <div className="border-t border-[#f3eeea] px-6 py-4 text-sm text-[#4a4a4a]">
                  <BarChart3 className="mr-2 inline text-[#ff5a1f]" size={16} />
                  Response rate up 9% this month
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FEATURES: cards with sample data ================= */}
        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="mx-auto max-w-[760px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Everything You Need to Measure Your Job Search
              </h2>
              <p className="mx-auto mt-5 max-w-[620px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Monitor every application, interview, recruiter interaction, and response so you always know what&apos;s working and where to improve.
              </p>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {featureCards.map((item) => (
                <article key={item.title} className="flex flex-col overflow-hidden rounded-[24px] border border-[#e9e2dc] bg-white">
                  <div className="border-b border-[#f3eeea] bg-[#fff7f3] p-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#6b7280]">
                      {item.sampleTitle} · Example
                    </p>
                    <div className="mt-4 space-y-3">
                      {item.sample.map((row) => (
                        <div key={row.label}>
                          <div className="flex items-center justify-between gap-3 text-xs font-bold text-[#0b0b0b]">
                            <span className="truncate">{row.label}</span>
                            <span>{row.value}</span>
                          </div>
                          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white">
                            <div className="h-full rounded-full bg-[#ff5a1f]" style={{ width: `${row.width}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold leading-tight text-[#0b0b0b]">{item.title}</h3>
                    <p className="mt-3 text-sm font-medium leading-6 text-[#4a4a4a]">{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= BENEFITS: numbered list ================= */}
        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto grid max-w-[1080px] gap-12 lg:grid-cols-[380px_1fr] lg:gap-20">
            <div className="lg:sticky lg:top-40 lg:self-start">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Turn Job Search Data Into Better Decisions
              </h2>
              <p className="mt-5 text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Stop guessing what works. Use real job search insights to refine your strategy and
                increase your chances of getting interviews.
              </p>
            </div>
            <ul className="border-t border-[#e9e2dc]">
              {benefitCards.map((item, index) => (
                <li key={item.title} className="flex items-start gap-6 border-b border-[#e9e2dc] py-7 transition-colors hover:bg-[#fff7f3] sm:px-4">
                  <p className="w-[64px] shrink-0 text-[40px] font-bold leading-none tracking-[-0.04em] text-[#ff5a1f]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div>
                    <h3 className="text-[19px] font-bold leading-tight text-[#0b0b0b]">{item.title}</h3>
                    <p className="mt-2 text-sm font-medium leading-6 text-[#4a4a4a]">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= AUDIENCE ================= */}
        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="mx-auto max-w-[760px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Who Benefits From Job Search Analytics?
              </h2>
              <p className="mx-auto mt-5 max-w-[620px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Whether you&apos;re applying to ten jobs or hundreds, FlashFire helps you understand your progress and improve your job search with real insights.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {audienceCards.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="flex items-start gap-4 rounded-[24px] border border-[#f3eeea] bg-[#fff7f3] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(255,90,31,0.10)]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#ff5a1f]">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="text-[17px] font-bold leading-tight text-[#0b0b0b]">{item.title}</h3>
                      <p className="mt-2 text-sm font-medium leading-6 text-[#4a4a4a]">{item.desc}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= HOW IT WORKS ================= */}
        <section id="how-it-works" className="bg-[#fff7f3] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="mx-auto max-w-[760px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Improve Your Job Search in 4 Simple Steps
              </h2>
              <p className="mx-auto mt-5 max-w-[620px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Track your progress, understand your results, and continuously improve every stage of your job search.
              </p>
            </div>

            <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {steps.map((step) => (
                <li key={step.title} className="border-t-2 border-[#ff5a1f] pt-6">
                  <p className="text-[48px] font-bold leading-none tracking-[-0.04em] text-[#ff5a1f]">{step.number}</p>
                  <h3 className="mt-6 text-[19px] font-bold leading-tight text-[#0b0b0b]">{step.title}</h3>
                  <p className="mt-3 text-sm font-medium leading-6 text-[#4a4a4a]">{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ================= COMPARISON: table ================= */}
        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-[900px]">
            <div className="mx-auto max-w-[760px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Why Job Search Analytics Beats Tracking Applications in Spreadsheets
              </h2>
              <p className="mx-auto mt-5 max-w-[620px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Spreadsheets help you record applications. FlashFire helps you understand what&apos;s actually working.
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-[24px] border border-[#e9e2dc] bg-white">
              <div className="grid grid-cols-2 text-[11px] font-bold uppercase tracking-[0.1em] sm:text-xs">
                <span className="px-4 py-4 text-[#6b7280] sm:px-8">Spreadsheet</span>
                <span className="bg-[#ff5a1f] px-4 py-4 text-white sm:px-8">FlashFire</span>
              </div>
              {comparisonRows.map((row) => (
                <div key={row.spreadsheet} className="grid grid-cols-2 border-t border-[#f3eeea] text-[13px] leading-6 sm:text-[15px]">
                  <p className="flex items-start gap-2 px-4 py-4 font-medium text-[#6b7280] sm:gap-3 sm:px-8">
                    <X size={16} className="mt-1 shrink-0 text-[#c4c8cf]" />
                    {row.spreadsheet}
                  </p>
                  <p className="flex items-start gap-2 bg-[#fff7f3] px-4 py-4 font-semibold text-[#0b0b0b] sm:gap-3 sm:px-8">
                    <Check size={16} strokeWidth={3} className="mt-1 shrink-0 text-[#ff5a1f]" />
                    {row.flashfire}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= PROBLEM: orange band ================= */}
        <section className="bg-[#ff5a1f] px-5 py-16 text-white sm:py-24">
          <div className="mx-auto grid max-w-[1080px] items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-white md:text-[2.4rem] xl:text-[46px]">
                Why Most Job Seekers Don&apos;t Know What&apos;s Working
              </h2>
              <p className="mt-5 text-sm font-medium leading-6 text-white/90 sm:text-base sm:leading-7">
                Many job seekers send dozens of applications without understanding why some
                receive interviews while others don&apos;t.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-white/30 p-6 sm:p-7">
                <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-white/80">Without FlashFire</h3>
                <ul className="mt-5 space-y-4">
                  {problemRows.map((row) => (
                    <li key={row.without} className="flex items-start gap-3 text-sm font-medium leading-6 text-white/80">
                      <X size={16} className="mt-1 shrink-0" />
                      {row.without}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[24px] bg-white p-6 text-[#0b0b0b] shadow-[0_30px_60px_rgba(0,0,0,0.12)] sm:p-7">
                <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#ff5a1f]">With FlashFire</h3>
                <ul className="mt-5 space-y-4">
                  {problemRows.map((row) => (
                    <li key={row.withFlashfire} className="flex items-start gap-3 text-sm font-semibold leading-6">
                      <Check size={16} strokeWidth={3} className="mt-1 shrink-0 text-[#ff5a1f]" />
                      {row.withFlashfire}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ================= RESULT METRICS: stat strip ================= */}
        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-[1080px]">
            <div className="mx-auto max-w-[760px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                See Your Job Search Progress Clearly
              </h2>
              <p className="mx-auto mt-5 max-w-[620px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Track meaningful metrics that help you improve your job search instead of simply counting applications.
              </p>
            </div>
            <ul className="mt-12 grid border-y border-[#e9e2dc] sm:grid-cols-2 lg:grid-cols-4">
              {resultMetrics.map((label) => (
                <li key={label} className="flex items-center justify-center gap-3 px-5 py-7">
                  <CheckCircle size={22} className="shrink-0 text-[#ff5a1f]" />
                  <p className="text-[16px] font-bold leading-tight text-[#0b0b0b]">{label}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= DESIGNED FOR ================= */}
        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto grid max-w-[1120px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
            <div>
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Designed for Job Seekers Who Want Measurable Progress
              </h2>
              <p className="mt-5 text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                FlashFire&apos;s job search analytics dashboard is built for candidates who want
                visibility into their job application tracking and real improvement in interview
                outcomes.
              </p>
              <p className="mt-4 text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Instead of guessing, you see clear signals - what converts, what doesn&apos;t, and
                where to focus next.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {designedFor.map((item) => (
                <article key={item.number} className="rounded-[24px] border border-[#e9e2dc] bg-white p-6">
                  <p className="text-[32px] font-bold leading-none tracking-[-0.04em] text-[#ff5a1f]">{item.number}</p>
                  <h3 className="mt-5 text-[17px] font-bold leading-tight text-[#0b0b0b]">{item.title}</h3>
                  <p className="mt-3 text-sm font-medium leading-6 text-[#4a4a4a]">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="relative mx-auto max-w-[1080px] overflow-hidden rounded-[32px] bg-[#ff5a1f] px-6 py-14 text-center text-white sm:py-20">
            <BarChart3 className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 text-white/10 sm:h-64 sm:w-64" />
            <div className="relative mx-auto max-w-[720px]">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-white md:text-[2.4rem] xl:text-[46px]">
                Ready to Improve Your Job Search?
              </h2>
              <p className="mx-auto mt-5 max-w-[560px] text-sm font-medium leading-6 text-white/90 sm:text-base sm:leading-7">
                Track your applications, measure your progress, and use real insights to make every
                job application more effective.
              </p>
              <button
                {...getButtonProps()}
                onClick={handleGetMeInterview}
                className="mt-8 inline-flex h-[56px] min-w-[200px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-white px-9 text-[17px] font-semibold text-[#c2410c] transition duration-200 hover:bg-[#fff0e8]"
              >
                Track My Job Search
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>

        <section id="faq" className={faqStyles.faqSection}>
          <div id="faq-header" className={faqStyles.header}>
            <h2>Frequently Asked Questions About Job Search Analytics</h2>
            <p>
              We get it, job search analytics can sound complex. Here&apos;s everything explained,
              plain and simple.
            </p>
          </div>

          <div className={faqStyles.faqContainer}>
            {dashboardAnalyticsFAQs.map((faq, index) => (
              <div
                key={faq.question}
                className={`${faqStyles.faqItem} ${
                  activeFaqIndex === index ? faqStyles.active : ""
                }`}
              >
                <button className={faqStyles.faqQuestion} onClick={() => handleFaqToggle(index)}>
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

function TrendingUpIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}
