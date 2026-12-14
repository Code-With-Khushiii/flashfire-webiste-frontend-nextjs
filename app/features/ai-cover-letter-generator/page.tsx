"use client";

import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  CheckCircle,
  FileText,
  Sparkles,
  Target,
  X,
  Zap,
} from "lucide-react";
import { FaPlus, FaTimes } from "react-icons/fa";
import Navbar from "@/src/components/navbar/navbar";
import Footer from "@/src/components/footer/footer";
import faqStyles from "@/src/components/homePageFAQ/homePageFAQ.module.css";
import { GTagUTM } from "@/src/utils/GTagUTM";
import { trackButtonClick, trackSignupIntent } from "@/src/utils/PostHogTracking";
import { useGeoBypass } from "@/src/utils/useGeoBypass";
import { localizeHref, stripLocalePrefix } from "@/src/utils/locale";

export default function CoverLetterPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);
  const { getButtonProps } = useGeoBypass({
    onBypass: () => {
      // Bypass will be handled by the event listener.
    },
  });

  const coverLetterFAQs = [
    {
      question: "How does FlashFire personalize each cover letter?",
      answer:
        "FlashFire reviews your resume and the job description together, then writes a cover letter that highlights the experience and skills most relevant to that specific role.",
    },
    {
      question: "Can I edit the generated cover letter?",
      answer:
        "Yes. Every generated cover letter is fully editable, so you can adjust tone, wording, and formatting before you apply.",
    },
    {
      question: "Will my cover letter match the job description?",
      answer:
        "Yes. FlashFire aligns your cover letter with the language and requirements in the job description to improve keyword and role relevance.",
    },
    {
      question: "Is the cover letter ATS-friendly?",
      answer:
        "Yes. Every cover letter uses clean, ATS-friendly formatting so it can be parsed correctly by applicant tracking systems.",
    },
    {
      question: "Can I generate unlimited cover letters?",
      answer: "Yes. You can create a new, tailored cover letter for as many job applications as you need.",
    },
    {
      question: "Can I use my existing resume?",
      answer: "Yes. Upload your existing resume and FlashFire will use it as the foundation for your cover letter.",
    },
    {
      question: "How long does it take to create a cover letter?",
      answer:
        "Most cover letters are ready to review within minutes of uploading your resume and the job description.",
    },
    {
      question: "Can I create cover letters for different industries?",
      answer:
        "Yes. FlashFire tailors each cover letter to the role and industry you're applying to, not a single generic template.",
    },
    {
      question: "Does FlashFire save my cover letters?",
      answer: "Yes. Your cover letters are saved to your account so you can revisit, reuse, or edit them anytime.",
    },
    {
      question: "Can fresh graduates use this tool?",
      answer:
        "Yes. Fresh graduates can use FlashFire to build a strong, professional cover letter even without prior work experience.",
    },
  ];

  const benefitCards = [
    {
      title: "Personalized for Every Job",
      desc:
        "Generate unique cover letters based on your resume and the job description instead of using generic templates.",
      icon: Sparkles,
    },
    {
      title: "Optimized for Recruiters",
      desc:
        "Use clean formatting and relevant keywords that help your application pass ATS screening and remain easy for recruiters to read.",
      icon: Target,
    },
    {
      title: "Create Cover Letters Faster",
      desc:
        "Build professional cover letters in minutes, edit them anytime, and reuse your best content across applications.",
      icon: Zap,
    },
  ];

  const builderSteps = [
    {
      eyebrow: "UPLOAD RESUME",
      title: "Upload Your Resume",
      desc: "We'll identify your experience, skills, and achievements.",
      visual: "upload",
    },
    {
      eyebrow: "PASTE JOB DESCRIPTION",
      title: "Paste the Job Description",
      desc: "We compare your background with the role to identify the most relevant experience.",
      visual: "match",
    },
    {
      eyebrow: "GENERATE & PERSONALIZE",
      title: "Generate & Personalize",
      desc: "Receive a professionally written cover letter that you can edit before applying.",
      visual: "generate",
    },
  ];

  const whyFlashfireCards = [
    { title: "Write Faster", desc: "Generate personalized cover letters within minutes.", icon: Zap },
    { title: "Tailor Every Application", desc: "Match every cover letter to the specific job.", icon: Target },
    { title: "Increase ATS Compatibility", desc: "Improve keyword relevance and application quality.", icon: CheckCircle },
    { title: "Edit Anytime", desc: "Customize every section before sending.", icon: Sparkles },
  ];

  const audienceLabels = [
    "Fresh Graduates",
    "Career Switchers",
    "Experienced Professionals",
    "International Candidates",
    "High-Volume Job Seekers",
    "Anyone tired of writing cover letters from scratch",
  ];

  const comparisonRows = [
    { generic: "Same content for every job", flashfire: "Personalized for every application" },
    { generic: "Manual editing", flashfire: "Faster customization" },
    { generic: "Limited keyword relevance", flashfire: "Better job-specific matching" },
    { generic: "Difficult to maintain", flashfire: "Easy to reuse and update" },
    { generic: "Generic structure", flashfire: "Professional formatting" },
  ];

  const audience = [
    {
      title: "Job Seekers Applying to Multiple Roles",
      desc: "Create customized cover letters for every application without rewriting from scratch.",
    },
    {
      title: "Fresh Graduates & Early-Career Professionals",
      desc: "Build professional cover letters even if you're applying for your first job.",
    },
    {
      title: "Experienced Professionals",
      desc: "Save time by generating tailored cover letters for different companies and positions.",
    },
    {
      title: "Anyone Looking to Write Better Cover Letters",
      desc: "Create personalized, recruiter-ready cover letters in minutes.",
    },
    {
      title: "Candidates Looking to Improve ATS Compatibility",
      desc: "Include relevant job-specific keywords and improve the quality of every application.",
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
          ? localStorage.getItem("utm_medium") || "Cover_Letter_Page"
          : "Cover_Letter_Page";

      try {
        GTagUTM({
          eventName: "sign_up_click",
          label: "Cover_Letter_Get_Me_Interview_Button",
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
        trackButtonClick("Get Me Interview", "cover_letter_cta", "cta", {
          button_location: "cover_letter_hero_section",
          section: "cover_letter_hero",
        });
        trackSignupIntent("cover_letter_cta", {
          signup_source: "cover_letter_hero_button",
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
      const isOnCoverLetterPage =
        stripLocalePrefix(normalizedPath) === "/features/cover-letter" ||
        stripLocalePrefix(normalizedPath) === "/features/ai-cover-letter-generator";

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

      if (isOnCoverLetterPage) {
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

  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "AI Cover Letter Generator",
    image: "https://pub-4518f8276e4445ffb4ae9629e58c26af.r2.dev/cover-letter.png",
    description:
      "AI cover letter generator built to create custom cover letters for every job. Use Flashfire's free cover letter generator and stand out faster.",
    brand: {
      "@type": "Brand",
      name: "FlashFire",
    },
    offers: {
      "@type": "Offer",
      url: "https://flashfirejobs.com/features/ai-cover-letter-generator",
      priceCurrency: "USD",
      price: "0",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      ratingCount: "68",
    },
  };

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Flashfire AI Cover Letter Generator",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://www.flashfirejobs.com/features/ai-cover-letter-generator",
    description: "AI cover letter generator built to create custom cover letters for every job. Use Flashfire's free cover letter generator and stand out faster.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", ratingCount: "68" },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: coverLetterFAQs.map((faq) => ({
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
      { "@type": "ListItem", position: 3, name: "AI Cover Letter Generator", item: "https://www.flashfirejobs.com/features/ai-cover-letter-generator" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />
      <main className="feature-sections min-h-screen overflow-x-hidden text-[#0b0b0b] bg-[#fffefd] font-['Satoshi',sans-serif]">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#fffefd] px-5 pb-16 pt-14 sm:pb-24 sm:pt-24">
          <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-[#fff0e8] blur-3xl" />
          <div className="relative mx-auto grid max-w-[1180px] items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <span className="mb-6 inline-flex min-h-[30px] items-center gap-2 rounded-full border border-[#f3eeea] bg-white px-4 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#ff5a1f]">
                <Sparkles size={12} />
                Personalized Cover Letters
              </span>
              <h1 className="text-balance text-[2.25rem] font-bold leading-[1.04] tracking-[-0.045em] text-[#0b0b0b] min-[480px]:text-[2.8rem] xl:text-[3.6rem]">
                Create <span className="whitespace-nowrap">Job-Specific</span> Cover Letters That{" "}
                <span className="text-[#ff5a1f]">Improve Interview Chances</span>
              </h1>
              <p className="mt-6 max-w-[540px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Create personalized cover letters tailored to every job description. Highlight
                your most relevant skills, improve keyword matching, and send applications with
                confidence.
              </p>

              <button
                {...getButtonProps()}
                onClick={handleGetMeInterview}
                className="mt-8 w-full sm:w-auto inline-flex h-[56px] min-w-[200px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#f05a20] px-9 text-[17px] font-medium text-white transition duration-200 hover:bg-[#dd4e16]"
              >
                Create My Cover Letter
                <ArrowRight size={16} />
              </button>

              <ul className="mt-8 grid max-w-[520px] gap-x-6 gap-y-3 text-sm font-semibold text-[#0b0b0b] sm:grid-cols-2">
                {[
                  "Personalized for every job",
                  "ATS-friendly formatting",
                  "Professional writing in minutes",
                  "Easy to edit and customize",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check size={15} strokeWidth={3} className="shrink-0 text-[#ff5a1f]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <HeroLetterMockup />
          </div>
        </section>

        {/* Everything you need */}
        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="mx-auto max-w-[760px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Everything You Need to Write Better Cover Letters
              </h2>
              <p className="mx-auto mt-5 max-w-[620px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Create professional cover letters that match every job application without starting from scratch each time.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {benefitCards.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="rounded-[24px] border border-[#f3eeea] bg-[#fff7f3] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(255,90,31,0.10)]"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#ff5a1f]">
                      <Icon size={22} />
                    </span>
                    <h3 className="mt-8 text-xl font-bold leading-tight text-[#0b0b0b]">{item.title}</h3>
                    <p className="mt-3 text-sm font-medium leading-6 text-[#4a4a4a]">{item.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why cover letters fail vs FlashFire */}
        <section className="bg-[#ff5a1f] px-5 py-16 text-white sm:py-24">
          <div className="mx-auto grid max-w-[1120px] items-center gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-white md:text-[2.4rem] xl:text-[46px]">
              Why Most Cover Letters Don&apos;t Get Responses
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-white/30 p-6 sm:p-7">
                <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-white/80">Generic Cover Letters</h3>
                <ul className="mt-5 space-y-4">
                  {[
                    "Generic cover letters look identical.",
                    "Important skills are often missing.",
                    "Every application takes too long to customize.",
                    "Recruiters quickly recognize copied content.",
                    "Valuable opportunities get missed.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-medium leading-6 text-white/80">
                      <X size={16} className="mt-1 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[24px] bg-white p-6 text-[#0b0b0b] shadow-[0_30px_60px_rgba(0,0,0,0.12)] sm:p-7">
                <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#ff5a1f]">With FlashFire</h3>
                <ul className="mt-5 space-y-4">
                  {[
                    "Personalized for every application",
                    "Highlights your most relevant experience",
                    "Matches job descriptions naturally",
                    "Saves hours of manual editing",
                    "Helps create stronger first impressions",
                  ].map((item) => (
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

        {/* 3 simple steps — split layout with mockups */}
        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-[1040px]">
            <div className="mx-auto max-w-[760px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Create a Personalized Cover Letter in 3 Simple Steps
              </h2>
              <p className="mx-auto mt-5 max-w-[620px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                ATS-friendly, recruiter-ready, and focused on real improvements that get results.
              </p>
            </div>

            <div className="mt-14 space-y-16 sm:space-y-20">
              {builderSteps.map((step, index) => (
                <div key={step.title} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
                  <div className={index % 2 === 1 ? "md:order-2" : ""}>
                    <p className="text-[56px] font-bold leading-none tracking-[-0.04em] text-[#ff5a1f] sm:text-[72px]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#6b7280]">{step.eyebrow}</p>
                    <h3 className="mt-2 text-[24px] font-bold leading-tight tracking-[-0.02em] text-[#0b0b0b]">{step.title}</h3>
                    <p className="mt-3 max-w-[420px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">{step.desc}</p>
                  </div>
                  <div className={`rounded-[28px] bg-[#fff7f3] p-5 sm:p-8 ${index % 2 === 1 ? "md:order-1" : ""}`}>
                    <StepVisual type={step.visual} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why job seekers use FlashFire */}
        <section className="bg-[#fff7f3] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="mx-auto max-w-[760px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Why Job Seekers Use FlashFire
              </h2>
            </div>
            <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {whyFlashfireCards.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="border-t-2 border-[#ff5a1f] pt-6">
                    <Icon size={26} className="text-[#ff5a1f]" />
                    <h3 className="mt-5 text-[19px] font-bold leading-tight text-[#0b0b0b]">{item.title}</h3>
                    <p className="mt-3 text-sm font-medium leading-6 text-[#4a4a4a]">{item.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Who is this for */}
        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-[900px] text-center">
            <div className="mx-auto max-w-[760px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Who Is This Cover Letter Builder For?
              </h2>
              <p className="mx-auto mt-5 max-w-[620px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Whether you&apos;re applying for your first job or your next leadership role, FlashFire helps you write stronger cover letters with less effort.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {audienceLabels.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-[#ffe0d1] bg-[#fff7f3] px-6 py-3 text-sm font-bold text-[#0b0b0b]"
                >
                  <CheckCircle size={16} strokeWidth={2.5} className="shrink-0 text-[#ff5a1f]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison table */}
        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-[900px]">
            <div className="mx-auto max-w-[760px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                FlashFire vs Generic Cover Letter Templates
              </h2>
            </div>
            <div className="mt-12 overflow-hidden rounded-[24px] border border-[#e9e2dc] bg-white">
              <div className="grid grid-cols-2 text-[11px] font-bold uppercase tracking-[0.1em] sm:text-xs">
                <span className="px-4 py-4 text-[#6b7280] sm:px-8">Generic Templates</span>
                <span className="bg-[#ff5a1f] px-4 py-4 text-white sm:px-8">FlashFire</span>
              </div>
              {comparisonRows.map((row) => (
                <div key={row.generic} className="grid grid-cols-2 border-t border-[#f3eeea] text-[13px] leading-6 sm:text-[15px]">
                  <p className="flex items-start gap-2 px-4 py-4 font-medium text-[#6b7280] sm:gap-3 sm:px-8">
                    <X size={16} className="mt-1 shrink-0 text-[#c4c8cf]" />
                    {row.generic}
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

        {/* Audience detail list */}
        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto grid max-w-[1080px] gap-12 lg:grid-cols-[400px_1fr] lg:gap-20">
            <div className="lg:sticky lg:top-40 lg:self-start">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Create Better Cover Letters
                <span className="text-[#ff5a1f]"> in 3 Simple Steps</span>
              </h2>
              <p className="mt-5 text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Create personalized, job-specific cover letters in minutes. Simply upload your
                resume, add the job description, and let FlashFire help you write a stronger
                application.
              </p>
            </div>

            <ul className="border-t border-[#e9e2dc]">
              {audience.map((item) => (
                <li key={item.title} className="flex items-start gap-4 border-b border-[#e9e2dc] py-6 transition-colors hover:bg-[#fff7f3] sm:px-4">
                  <CheckCircle size={20} className="mt-0.5 shrink-0 text-[#ff5a1f]" />
                  <div>
                    <h3 className="text-[17px] font-bold leading-snug text-[#0b0b0b]">{item.title}</h3>
                    <p className="mt-1 text-sm font-medium leading-6 text-[#4a4a4a]">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="relative mx-auto max-w-[1080px] overflow-hidden rounded-[32px] bg-[#ff5a1f] px-6 py-14 text-center text-white sm:py-20">
            <FileText className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 text-white/10 sm:h-64 sm:w-64" />
            <div className="relative mx-auto max-w-[720px]">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-white md:text-[2.4rem] xl:text-[46px]">
                Ready to Create Better Cover Letters?
              </h2>
              <p className="mx-auto mt-5 max-w-[520px] text-sm font-medium leading-6 text-white/90 sm:text-base sm:leading-7">
                Build personalized cover letters for every application, save hours of manual
                writing, and apply with confidence.
              </p>
              <button
                {...getButtonProps()}
                onClick={handleGetMeInterview}
                className="mt-8 inline-flex h-[56px] min-w-[200px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-white px-9 text-[17px] font-semibold text-[#c2410c] transition duration-200 hover:bg-[#fff0e8]"
              >
                Create My Cover Letter
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>

        <section id="faq" className={faqStyles.faqSection}>
          <div id="faq-header" className={faqStyles.header}>
            <h2>Frequently Asked Questions About Cover Letter Builder</h2>
            <p>
              We get it, cover letter writing can sound complex. Here&apos;s everything explained,
              plain and simple.
            </p>
          </div>

          <div className={faqStyles.faqContainer}>
            {coverLetterFAQs.map((faq, index) => (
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

function Mark({ children }: { children: React.ReactNode }) {
  return <mark className="rounded bg-[#ffe6da] px-1 text-[#0b0b0b]">{children}</mark>;
}

function HeroLetterMockup() {
  return (
    <div className="mx-auto w-full max-w-[460px] overflow-hidden rounded-[24px] border border-[#e9e2dc] bg-white shadow-[0_30px_70px_rgba(255,90,31,0.12)]">
      <div className="flex items-center justify-between gap-3 border-b border-[#f3eeea] bg-[#fff7f3] px-5 py-3.5">
        <p className="flex items-center gap-2 text-sm font-bold text-[#0b0b0b]">
          <FileText size={16} className="text-[#ff5a1f]" />
          Cover letter
        </p>
        <p className="text-xs font-semibold text-[#6b7280]">Example</p>
      </div>
      <div className="space-y-4 px-6 py-6 text-[13px] font-medium leading-6 text-[#4a4a4a] sm:px-8">
        <p className="font-bold text-[#0b0b0b]">Dear Hiring Manager,</p>
        <p>
          I&apos;m applying for the <Mark>Product Analyst</Mark> role. In my last position I built{" "}
          <Mark>SQL dashboards</Mark> that helped the team decide what to ship next.
        </p>
        <p>
          Your posting asks for someone who is comfortable with <Mark>A/B testing</Mark> and{" "}
          <Mark>stakeholder communication</Mark>. Both were part of my weekly work.
        </p>
        <p>
          I&apos;d welcome the chance to talk about how I can help.
          <br />
          Best regards,
          <br />
          Jordan
        </p>
      </div>
      <div className="flex items-center gap-2 border-t border-[#f3eeea] px-6 py-4 sm:px-8">
        <CheckCircle size={15} className="text-[#ff5a1f]" />
        <span className="text-xs font-semibold text-[#4a4a4a]">Matched to job description</span>
      </div>
    </div>
  );
}

function StepVisual({ type }: { type: string }) {
  const card = "rounded-[20px] border border-[#f3eeea] bg-white p-5 shadow-[0_18px_40px_rgba(255,90,31,0.08)] sm:p-6";
  const label = "mb-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide text-[#ff5a1f]";

  if (type === "match") {
    return (
      <div className={card}>
        <div className={label}>
          <Target size={14} />
          Matching your background
        </div>
        <ul className="divide-y divide-[#f3eeea]">
          {["SQL dashboards", "A/B testing", "Stakeholder communication"].map((skill) => (
            <li key={skill} className="flex items-center justify-between gap-3 py-3 text-sm font-semibold text-[#0b0b0b]">
              {skill}
              <CheckCircle size={17} className="shrink-0 text-[#ff5a1f]" />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (type === "generate") {
    return (
      <div className={card}>
        <div className={label}>
          <Sparkles size={14} />
          Final cover letter
        </div>
        <p className="text-sm font-bold text-[#0b0b0b]">Dear Hiring Manager,</p>
        <p className="mt-2 text-[13px] font-medium leading-6 text-[#4a4a4a]">
          I&apos;m applying for the <Mark>Product Analyst</Mark> role. In my last position I built{" "}
          <Mark>SQL dashboards</Mark> that helped the team decide what to ship next.
        </p>
        <p className="mt-4 border-t border-[#f3eeea] pt-4 text-xs font-semibold text-[#6b7280]">
          Edit any line before you apply
        </p>
      </div>
    );
  }

  return (
    <div className={card}>
      <div className="flex items-center gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fff0e9] text-[#ff5a1f]">
          <FileText size={22} />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-[#0b0b0b]">Jordan_Resume.pdf</p>
          <p className="text-xs font-medium text-[#6b7280]">Experience, skills and achievements</p>
        </div>
      </div>
      <div className="mt-5 rounded-xl border border-dashed border-[#ffd2bd] bg-[#fff7f3] px-4 py-6 text-center text-xs font-semibold text-[#6b7280]">
        Drop your resume here
      </div>
    </div>
  );
}
