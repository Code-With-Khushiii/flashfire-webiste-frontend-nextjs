"use client";

import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Check,
  CheckCircle,
  Clock,
  Filter,
  GraduationCap,
  Globe,
  Search,
  Target,
  Trophy,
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

export default function PrecisionTargetingPage() {
  const router = useRouter();
  const pathname = usePathname();
  const { getButtonProps } = useGeoBypass({ onBypass: () => {} });
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);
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
          ? localStorage.getItem("utm_medium") || "Precision_Targeting_Page"
          : "Precision_Targeting_Page";

      try {
        GTagUTM({
          eventName: "sign_up_click",
          label: "Precision_Targeting_Get_Me_Interview_Button",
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
        trackButtonClick("Get Me Interview", "precision_targeting_cta", "cta", {
          button_location: "precision_targeting_hero_section",
          section: "precision_targeting_hero",
        });
        trackSignupIntent("precision_targeting_cta", {
          signup_source: "precision_targeting_hero_button",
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
      const isOnPrecisionTargetingPage =
        stripLocalePrefix(normalizedPath) === "/features/precision-targeting" ||
        stripLocalePrefix(normalizedPath) === "/features/ai-job-targeting";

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

      if (isOnPrecisionTargetingPage) {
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

  const targetAudience = [
    {
      title: "International Students",
      desc: "Target employers more likely to sponsor international candidates.",
      icon: Users,
    },
    {
      title: "Career Switchers",
      desc: "Focus on roles where your transferable skills are valued.",
      icon: Briefcase,
    },
    {
      title: "Experienced Professionals",
      desc: "Prioritize senior roles that match your expertise.",
      icon: Trophy,
    },
    {
      title: "Fresh Graduates",
      desc: "Discover entry-level opportunities that fit your education and skills.",
      icon: GraduationCap,
    },
    {
      title: "Remote Job Seekers",
      desc: "Find remote jobs that align with your experience.",
      icon: Globe,
    },
    {
      title: "Professionals Seeking Faster Interviews",
      desc: "Spend less time applying and more time preparing for interviews.",
      icon: Clock,
    },
  ];

  const howItWorksSteps = [
    {
      title: "Analyze Your Experience",
      desc: "We review your resume, work history, skills, and career preferences to understand which roles fit your background.",
      icon: Search,
    },
    {
      title: "Identify High-Match Opportunities",
      desc: "Relevant jobs are shortlisted based on your experience, resume alignment, skills, and hiring requirements.",
      icon: Filter,
    },
    {
      title: "Focus Your Applications",
      desc: "Apply only to opportunities where your qualifications closely match employer expectations.",
      icon: Target,
    },
    {
      title: "Continuously Improve Your Results",
      desc: "Application outcomes help refine future recommendations so your job search becomes more effective over time.",
      icon: BarChart3,
    },
  ];

  const stats = [
    { label: "Apply to Better-Fit Roles" },
    { label: "Higher Resume Match" },
    { label: "Save Hours Every Week" },
    { label: "More Interview Opportunities" },
  ];

  const problemComparison = [
    ["Apply everywhere", "Focus on high-match jobs"],
    ["Generic applications", "Relevant opportunities"],
    ["Low interview rates", "Better interview potential"],
    ["Time-consuming search", "Smarter applications"],
    ["No clear strategy", "Data-backed recommendations"],
  ];

  const benefitCards = [
    {
      title: "Find Better Opportunities",
      desc: "Discover jobs aligned with your skills and experience.",
      icon: Search,
    },
    {
      title: "Avoid Low-Match Roles",
      desc: "Stop wasting time on opportunities that don't fit your profile.",
      icon: X,
    },
    {
      title: "Improve Interview Chances",
      desc: "Focus on applications with stronger alignment to employer requirements.",
      icon: CheckCircle,
    },
    {
      title: "Save Time Every Week",
      desc: "Spend less time searching and more time preparing for interviews.",
      icon: Clock,
    },
  ];

  const sampleMatches = [
    { role: "Senior Software Engineer", meta: "Remote - Full-time", score: 94, apply: true },
    { role: "Backend Developer", meta: "Austin - Hybrid", score: 88, apply: true },
    { role: "Platform Engineer", meta: "New York - On-site", score: 81, apply: true },
    { role: "Engineering Manager", meta: "Seattle - On-site", score: 42, apply: false },
  ];

  const massApplying = [
    "Apply to every opening",
    "Low resume relevance",
    "High rejection rate",
    "Time-consuming",
    "No clear strategy",
    "Repetitive applications",
  ];

  const precisionTargeting = [
    "Focus on high-match opportunities",
    "Better resume and role alignment",
    "Higher interview potential",
    "Faster, more efficient job search",
    "Data-driven targeting",
    "Quality over quantity",
  ];

  const jobTargetingFAQs = [
    {
      question: "What is precision job targeting?",
      answer:
        "Precision job targeting is an approach that focuses your applications on roles that closely match your skills, experience, and career goals, instead of applying to every available opening.",
    },
    {
      question: "How does FlashFire identify the best jobs for me?",
      answer:
        "FlashFire reviews your resume, work history, skills, and career preferences, then shortlists roles based on how closely they align with your background and hiring requirements.",
    },
    {
      question: "Why is targeted job searching better than mass applying?",
      answer:
        "Targeted applications focus your effort on roles where your profile is genuinely competitive, which can lead to better resume alignment and stronger interview potential than sending out applications indiscriminately.",
    },
    {
      question: "Can FlashFire help improve my interview rate?",
      answer:
        "By focusing your applications on higher-match opportunities, FlashFire helps you apply where your qualifications align more closely with employer expectations, which can improve your interview potential.",
    },
    {
      question: "Does FlashFire consider my resume and work experience?",
      answer:
        "Yes. Your resume, work history, and skills are core inputs FlashFire uses to determine which roles are the best fit for your profile.",
    },
    {
      question: "Can I target remote jobs?",
      answer:
        "Yes, FlashFire can help you find remote opportunities that align with your experience and preferences.",
    },
    {
      question: "Is precision targeting suitable for career switchers?",
      answer:
        "Yes. FlashFire helps career switchers focus on roles where their transferable skills are valued, rather than applying broadly across unrelated positions.",
    },
    {
      question: "Can international students use FlashFire?",
      answer:
        "Yes, FlashFire helps international students target employers who are more likely to sponsor or consider visa holders.",
    },
    {
      question: "How often are job recommendations updated?",
      answer:
        "Job recommendations are refreshed regularly as new opportunities become available and as your application outcomes help refine future matches.",
    },
    {
      question: "Does FlashFire help optimize my resume for better matches?",
      answer:
        "FlashFire looks at your resume alignment with each role and helps highlight where adjustments could improve your match to a given opportunity.",
    },
    {
      question: "Can I customize the types of jobs I want to target?",
      answer:
        "Yes, your career preferences, role interests, and priorities help shape which opportunities are shortlisted for you.",
    },
    {
      question: "How does FlashFire improve my job search over time?",
      answer:
        "Application outcomes, including responses and rejections, are used to refine future recommendations so your job search becomes more effective over time.",
    },
  ];

  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "AI Job Targeting",
    image: "https://pub-4518f8276e4445ffb4ae9629e58c26af.r2.dev/job-tracker.png",
    description:
      "Precision job targeting using AI ensures every application matches recruiter intent. Stop wasting applications and start getting interviews.",
    brand: { "@type": "Brand", name: "FlashFire" },
    offers: {
      "@type": "Offer",
      url: "https://flashfirejobs.com/features/ai-job-targeting",
      priceCurrency: "USD",
      price: "0",
    },
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", ratingCount: "478" },
  };

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Flashfire AI Job Targeting",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://www.flashfirejobs.com/features/ai-job-targeting",
    description: "Precision job targeting using AI ensures every application matches recruiter intent. Stop wasting applications and start getting interviews.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", ratingCount: "478" },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.flashfirejobs.com" },
      { "@type": "ListItem", position: 2, name: "Features", item: "https://www.flashfirejobs.com/feature" },
      { "@type": "ListItem", position: 3, name: "AI Job Targeting", item: "https://www.flashfirejobs.com/features/ai-job-targeting" },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: jobTargetingFAQs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      <main className="feature-sections min-h-screen overflow-x-hidden text-[#0b0b0b] bg-[#fffefd] font-['Satoshi',sans-serif]">
        <section className="relative overflow-hidden bg-[#fffefd] px-5 pb-14 pt-14 sm:pb-24 sm:pt-24">
          <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-[#fff0e8] blur-3xl" />
          <div className="relative mx-auto grid max-w-[1180px] items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <span className="mb-6 inline-flex min-h-[30px] items-center gap-2 rounded-full border border-[#f3eeea] bg-white px-4 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#ff5a1f]">
                <Target size={13} />
                Higher Match Job Applications
              </span>
              <h1 className="text-balance text-[2.25rem] font-bold leading-[1.04] tracking-[-0.045em] text-[#0b0b0b] min-[480px]:text-[2.8rem] md:text-[3.4rem] xl:text-[4rem]">
                Apply to Jobs You&apos;re Most{" "}
                <span className="text-[#ff5a1f]">Likely to Get Interviewed For</span>
              </h1>
              <p className="mt-6 max-w-[560px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                FlashFire identifies the jobs that best match your skills, experience, resume, and
                career goals, helping you focus your applications on opportunities with a higher
                likelihood of interview calls.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                <button
                  {...getButtonProps()}
                  onClick={handleGetMeInterview}
                  className="inline-flex h-[56px] w-full sm:w-auto min-w-0 sm:min-w-[200px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#f05a20] px-9 text-[17px] font-medium text-white transition duration-200 hover:bg-[#dd4e16]"
                >
                  Find My Best-Match Jobs
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  onClick={handleHowItWorks}
                  className="inline-flex h-[56px] w-full sm:w-auto items-center justify-center whitespace-nowrap rounded-full border border-[#e9e2dc] bg-white px-8 text-[15px] font-semibold text-[#0b0b0b] transition duration-200 hover:border-[#ffd2bd] hover:text-[#ff5a1f]"
                >
                  How It Works
                </button>
              </div>

              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-[#0b0b0b]">
                {["No signup required", "100% secure", "Works with free LinkedIn"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check size={15} strokeWidth={3} className="text-[#ff5a1f]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mx-auto w-full max-w-[500px] overflow-hidden rounded-[24px] border border-[#e9e2dc] bg-white shadow-[0_30px_70px_rgba(255,90,31,0.12)]">
              <div className="flex items-center justify-between gap-3 border-b border-[#f3eeea] bg-[#fff7f3] px-5 py-3.5">
                <p className="text-sm font-bold text-[#0b0b0b]">Your job matches</p>
                <p className="text-xs font-semibold text-[#6b7280]">Example</p>
              </div>
              {sampleMatches.map((job) => (
                <div key={job.role} className="border-b border-[#f3eeea] px-5 py-4 last:border-b-0">
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#0b0b0b]">{job.role}</p>
                      <p className="text-xs font-medium text-[#6b7280]">{job.meta}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
                        job.apply ? "bg-[#fff0e8] text-[#c2410c]" : "bg-[#f3f4f6] text-[#6b7280]"
                      }`}
                    >
                      {job.apply ? "Apply" : "Skip"}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#f3f4f6]">
                      <div
                        className={`h-full rounded-full ${job.apply ? "bg-[#ff5a1f]" : "bg-[#d1d5db]"}`}
                        style={{ width: `${job.score}%` }}
                      />
                    </div>
                    <p className="w-[68px] text-right text-xs font-bold text-[#0b0b0b]">{job.score}% match</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-[900px]">
            <div className="mx-auto max-w-[720px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Why Most Job Seekers Don&apos;t Get Enough Interviews
              </h2>
              <p className="mx-auto mt-5 max-w-[620px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Many applicants spend hours applying to every available role without knowing whether they&apos;re actually a good match. The result is more rejections, wasted time, and fewer interview opportunities.
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-[24px] border border-[#e9e2dc] bg-white">
              <div className="grid grid-cols-2 text-[11px] font-bold uppercase tracking-[0.1em] sm:text-xs">
                <span className="px-4 py-4 text-[#6b7280] sm:px-8">Without FlashFire</span>
                <span className="bg-[#ff5a1f] px-4 py-4 text-white sm:px-8">With FlashFire</span>
              </div>
              {problemComparison.map(([without, withFlashFire]) => (
                <div key={without} className="grid grid-cols-2 border-t border-[#f3eeea] text-[13px] leading-6 sm:text-[15px]">
                  <p className="flex items-start gap-2 px-4 py-4 font-medium text-[#6b7280] sm:gap-3 sm:px-8">
                    <X size={16} className="mt-1 shrink-0 text-[#c4c8cf]" />
                    {without}
                  </p>
                  <p className="flex items-start gap-2 bg-[#fff7f3] px-4 py-4 font-semibold text-[#0b0b0b] sm:gap-3 sm:px-8">
                    <Check size={16} strokeWidth={3} className="mt-1 shrink-0 text-[#ff5a1f]" />
                    {withFlashFire}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#ff5a1f] px-5 py-16 text-white sm:py-24">
          <div className="mx-auto grid max-w-[1080px] items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-white md:text-[2.4rem] xl:text-[46px]">
                Why Targeted Job Applications Beat Mass Applying
              </h2>
              <p className="mt-5 text-sm font-medium leading-6 text-white/90 sm:text-base sm:leading-7">
                Sending hundreds of applications doesn&apos;t guarantee interviews. Applying
                strategically to the right opportunities delivers better results with less effort.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-white/30 p-6 sm:p-7">
                <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-white/80">Mass Applying</h3>
                <ul className="mt-5 space-y-4">
                  {massApplying.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-medium leading-6 text-white/80">
                      <X size={16} className="mt-1 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[24px] bg-white p-6 text-[#0b0b0b] shadow-[0_30px_60px_rgba(0,0,0,0.12)] sm:p-7">
                <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#ff5a1f]">
                  FlashFire&apos;s Precision Targeting
                </h3>
                <ul className="mt-5 space-y-4">
                  {precisionTargeting.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-semibold leading-6">
                      <Check size={16} strokeWidth={3} className="mt-1 shrink-0 text-[#ff5a1f]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto grid max-w-[1080px] gap-12 lg:grid-cols-[380px_1fr] lg:gap-20">
            <div className="lg:sticky lg:top-40 lg:self-start">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Who Benefits From Precision Job Targeting?
              </h2>
              <p className="mt-5 text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Whether you&apos;re applying for your first job or your next leadership role,
                FlashFire helps you focus on opportunities that match your background and career
                goals.
              </p>
            </div>
            <ul className="border-t border-[#e9e2dc]">
              {targetAudience.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="flex items-start gap-4 border-b border-[#e9e2dc] py-6 transition-colors hover:bg-[#fff7f3] sm:px-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fff0e9] text-[#ff5a1f]">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="text-[17px] font-bold text-[#0b0b0b]">{item.title}</h3>
                      <p className="mt-1 text-sm font-medium leading-6 text-[#4a4a4a]">{item.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="how-it-works" className="bg-[#fff7f3] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="mx-auto max-w-[720px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                How FlashFire Finds Your Best Job Matches
              </h2>
              <p className="mx-auto mt-5 max-w-[620px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Every recommendation is designed to help you spend less time searching and more time interviewing.
              </p>
            </div>

            <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {howItWorksSteps.map((item, index) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="border-t-2 border-[#ff5a1f] pt-6">
                    <div className="flex items-center justify-between">
                      <p className="text-[48px] font-bold leading-none tracking-[-0.04em] text-[#ff5a1f]">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <Icon size={24} className="text-[#ff5a1f]" />
                    </div>
                    <h3 className="mt-6 text-[19px] font-bold leading-tight text-[#0b0b0b]">{item.title}</h3>
                    <p className="mt-3 text-sm font-medium leading-6 text-[#4a4a4a]">{item.desc}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-[1080px]">
            <div className="mx-auto max-w-[720px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Why Job Seekers Choose Precision Targeting
              </h2>
              <p className="mx-auto mt-5 max-w-[620px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Applying to better-matched opportunities can improve interview rates while reducing unnecessary applications.
              </p>
            </div>
            <ul className="mt-12 grid border-y border-[#e9e2dc] sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <li key={stat.label} className="flex items-center justify-center gap-3 px-5 py-7">
                  <CheckCircle size={22} className="shrink-0 text-[#ff5a1f]" />
                  <p className="text-[16px] font-bold leading-tight text-[#0b0b0b]">{stat.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-[900px]">
            <div className="mx-auto max-w-[720px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Why Precision Job Targeting Works
              </h2>
              <p className="mx-auto mt-5 max-w-[620px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Applying to fewer, better-matched jobs often produces stronger results than sending hundreds of applications.
              </p>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {benefitCards.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="flex items-start gap-4 rounded-[24px] border border-[#f3eeea] bg-[#fff7f3] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(255,90,31,0.10)] sm:p-7"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#ff5a1f]">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#0b0b0b]">{item.title}</h3>
                      <p className="mt-2 text-sm font-medium leading-6 text-[#4a4a4a]">{item.desc}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="faq" className={faqStyles.faqSection}>
          <div id="faq-header" className={faqStyles.header}>
            <h2>Frequently Asked Questions About Precision Job Targeting</h2>
          </div>

          <div className={faqStyles.faqContainer}>
            {jobTargetingFAQs.map((faq, index) => (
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

        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="relative mx-auto max-w-[1080px] overflow-hidden rounded-[32px] bg-[#ff5a1f] px-6 py-14 text-center text-white sm:py-20">
            <Target className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 text-white/10 sm:h-64 sm:w-64" />
            <div className="relative mx-auto max-w-[720px]">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-white md:text-[2.4rem] xl:text-[46px]">
                Ready to Focus on the Right Opportunities?
              </h2>
              <p className="mx-auto mt-5 max-w-[600px] text-sm font-medium leading-6 text-white/90 sm:text-base sm:leading-7">
                Instead of sending hundreds of applications, start applying to jobs that better match
                your skills, experience, and career goals.
              </p>
              <button
                {...getButtonProps()}
                onClick={handleGetMeInterview}
                className="mt-8 inline-flex h-[56px] min-w-[200px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-white px-9 text-[17px] font-semibold text-[#c2410c] transition duration-200 hover:bg-[#fff0e8]"
              >
                Find My Best-Match Jobs
                <ArrowRight size={17} />
              </button>
              <p className="mt-5 text-[13px] font-medium text-white/90">
                No credit card required. Setup in 5 minutes.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
