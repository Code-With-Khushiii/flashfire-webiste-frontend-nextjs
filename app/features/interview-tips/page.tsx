"use client";

import React, { useCallback, useState } from "react";
import {
  ArrowRight,
  Brain,
  Briefcase,
  Check,
  CheckCircle,
  Code,
  GraduationCap,
  MessageSquareText,
  Repeat,
  Shield,
  Target,
  Trophy,
  Users,
  Zap,
  X,
} from "lucide-react";
import { FaPlus, FaTimes } from "react-icons/fa";
import Navbar from "@/src/components/navbar/navbar";
import Footer from "@/src/components/footer/footer";
import HomePageHappyUsers from "@/src/components/homePageHappyUsers/homePageHappyUsers";
import faqStyles from "@/src/components/homePageFAQ/homePageFAQ.module.css";
import { GTagUTM } from "@/src/utils/GTagUTM";
import { trackButtonClick, trackSignupIntent } from "@/src/utils/PostHogTracking";
import { useGeoBypass } from "@/src/utils/useGeoBypass";

export default function FlashFireInterview() {
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);
  const { getButtonProps } = useGeoBypass({
    onBypass: () => {
      // handled globally
    },
  });

  const interviewFAQs = [
    {
      question: "What is AI interview practice, and how does it work?",
      answer:
        "AI interview practice uses artificial intelligence to simulate real interview questions and provide instant feedback. FlashFire's AI interview tool helps candidates practice mock interviews and prepare confidently for real interviews.",
    },
    {
      question: "Is this an AI mock interview or real interview questions?",
      answer:
        "FlashFire offers AI mock interviews built from real job descriptions, allowing users to practice interview questions they are likely to face in actual interviews.",
    },
    {
      question: "How does AI interview preparation help improve confidence?",
      answer:
        "AI interview preparation helps candidates practice repeatedly, receive instant feedback, and improve structure and clarity, leading to more confident interview performance.",
    },
    {
      question: "How does FlashFire personalize interview questions?",
      answer:
        "FlashFire generates questions based on your job title, experience level, and target position, so every practice session matches the interviews you're actually preparing for.",
    },
    {
      question: "Can I practice interviews for different job roles?",
      answer:
        "Yes. You can switch between roles, industries, and experience levels, and FlashFire will adjust the questions to match each target position.",
    },
    {
      question: "Will I receive feedback after every answer?",
      answer:
        "Yes. FlashFire gives instant feedback after each answer, highlighting what worked well and what to improve before your next attempt.",
    },
    {
      question: "Can I practice behavioral and technical interviews?",
      answer:
        "Yes. FlashFire supports both behavioral questions using frameworks like STAR and technical questions specific to your role.",
    },
    {
      question: "Does FlashFire help improve communication skills?",
      answer:
        "Yes. Feedback covers clarity, structure, and delivery, helping you communicate your answers more confidently and effectively.",
    },
    {
      question: "How do interview readiness scores work?",
      answer:
        "Your readiness score is based on your communication, confidence, and answer quality across practice sessions, so you can track how prepared you are over time.",
    },
    {
      question: "Can fresh graduates use FlashFire?",
      answer:
        "Yes. FlashFire is built for fresh graduates as well as experienced professionals, adjusting question difficulty to your experience level.",
    },
    {
      question: "Can I practice unlimited interviews?",
      answer:
        "Yes. You can run as many practice sessions as you need until you feel confident and ready for the real interview.",
    },
    {
      question: "Can I track my improvement over time?",
      answer:
        "Yes. FlashFire tracks your performance across sessions so you can see how your communication, confidence, and answer quality improve.",
    },
    {
      question: "Is FlashFire suitable for experienced professionals?",
      answer:
        "Yes. Experienced professionals and management candidates can use FlashFire to prepare for leadership and senior-level interview questions.",
    },
  ];

  const featureCards = [
    {
      icon: Brain,
      title: "Practice Questions That Match Your Role",
      desc:
        "Get interview questions based on your job title, experience level, and target position.",
    },
    {
      icon: MessageSquareText,
      title: "Build Better Interview Answers",
      desc:
        "Improve answer structure using frameworks like STAR while keeping your responses natural and relevant.",
    },
    {
      icon: CheckCircle,
      title: "Instant Feedback After Every Answer",
      desc:
        "Discover where you need stronger examples, clearer communication, or better storytelling before the real interview.",
    },
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Practice Anytime",
      desc: "Prepare before interviews whenever you want.",
    },
    {
      icon: MessageSquareText,
      title: "Improve Answer Quality",
      desc: "Learn how to communicate clearly and confidently.",
    },
    {
      icon: Shield,
      title: "Reduce Interview Anxiety",
      desc: "Practice repeatedly until your answers feel natural.",
    },
    {
      icon: Target,
      title: "Track Progress",
      desc: "See how your interview performance improves over time.",
    },
  ];

  const comparisonRows = [
    { alone: "No structured feedback", flashfire: "Instant answer feedback" },
    { alone: "Unsure if answers are good", flashfire: "Clear improvement suggestions" },
    { alone: "Hard to measure progress", flashfire: "Interview readiness tracking" },
    { alone: "Generic preparation", flashfire: "Role-specific interview questions" },
    { alone: "Limited practice", flashfire: "Unlimited interview sessions" },
  ];

  const howItWorksSteps = [
    {
      icon: Target,
      title: "Choose Your Job Role",
      desc: "Select your target position and experience level.",
    },
    {
      icon: MessageSquareText,
      title: "Practice Interview Questions",
      desc: "Answer realistic interview questions based on your role.",
    },
    {
      icon: CheckCircle,
      title: "Review Feedback & Improve",
      desc: "Receive actionable suggestions and continue practicing until you're confident.",
    },
  ];

  const stats = [
    {
      value: "1.1M+",
      label: "QUESTIONS PRACTICED",
      bullets: ["Real interview-style questions", "Practiced across roles & levels", "Built from real job descriptions"],
    },
    {
      value: "92%",
      label: "INTERVIEW READINESS SCORE",
      bullets: ["Clear structure & guidance", "Reduced interview anxiety", "More confident responses"],
    },
    {
      value: "50+",
      label: "PRACTICE SESSIONS COMPLETED",
      bullets: ["No guesswork in answers", "Instant feedback after each response", "Focused improvement areas"],
    },
    {
      value: "3x",
      label: "CONFIDENCE IMPROVEMENT",
      bullets: ["Tech, product & analytics", "Business & operations roles", "Entry to experienced levels"],
    },
  ];

  const audience = [
    {
      title: "Fresh Graduates",
      icon: GraduationCap,
      desc: "Learn how to answer confidently and professionally in your first interviews.",
    },
    {
      title: "Career Switchers",
      icon: Repeat,
      desc: "Reposition your experience and practice answering questions for a new role or industry.",
    },
    {
      title: "Experienced Professionals",
      icon: Trophy,
      desc: "Sharpen your answers for senior-level and leadership interview questions.",
    },
    {
      title: "Technical Candidates",
      icon: Code,
      desc: "Practice technical and behavioral questions specific to your domain.",
    },
    {
      title: "Management Professionals",
      icon: Briefcase,
      desc: "Prepare for leadership, strategy, and people-management interview questions.",
    },
    {
      title: "Anyone Preparing for Interviews",
      icon: Users,
      desc: "Build confidence and clarity before any interview, at any career stage.",
    },
  ];

  const handleFaqToggle = (index: number) => {
    setActiveFaqIndex(activeFaqIndex === index ? null : index);
  };

  const handleCTAClick = useCallback((label: string, location: string) => {
    const getLocal = (key: string, fallback: string) =>
      typeof window !== "undefined" ? localStorage.getItem(key) || fallback : fallback;

    const utmSource = getLocal("utm_source", "WEBSITE");
    const utmMedium = getLocal("utm_medium", "Interview_Tips_Page");
    const utmCampaign = getLocal("utm_campaign", "Website");

    GTagUTM({
      eventName: "sign_up_click",
      label: `${location}_${label.replace(/\s+/g, "_")}`,
      utmParams: {
        utm_source: utmSource,
        utm_medium: utmMedium,
        utm_campaign: utmCampaign,
      },
    });

    trackButtonClick(label, `${location}_cta`, "cta", {
      button_location: location,
      section: "interview_tips_page",
    });

    trackSignupIntent(`${location}_cta`, {
      signup_source: location,
      funnel_stage: "signup_intent",
    });

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("showStrategyCallCard"));
    }
  }, []);

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Flashfire AI Interview Practice Tool",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://www.flashfirejobs.com/features/interview-tips",
    description: "Practice mock interviews with FlashFire's AI interview tool. Get instant feedback, improve answers, and prepare confidently for real interviews.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", ratingCount: "74" },
  };

  const faqSchemaInterview = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: interviewFAQs.map((faq) => ({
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
      { "@type": "ListItem", position: 3, name: "AI Interview Practice", item: "https://www.flashfirejobs.com/features/interview-tips" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchemaInterview) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />
      <main className="feature-sections min-h-screen overflow-x-hidden text-[#0b0b0b] bg-[#fffefd] font-['Satoshi',sans-serif]">
        <section className="relative overflow-hidden bg-[#fffefd] px-5 pb-16 pt-14 sm:pb-24 sm:pt-24">
          <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-[#fff0e8] blur-3xl" />
          <div className="relative mx-auto grid max-w-[1180px] items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <span className="mb-6 inline-flex min-h-[30px] items-center rounded-full border border-[#f3eeea] bg-white px-4 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#ff5a1f]">
                # Personalized Interview Practice
              </span>
              <h1 className="text-balance text-[2.25rem] font-bold leading-[1.04] tracking-[-0.045em] text-[#0b0b0b] min-[480px]:text-[2.8rem] xl:text-[3.6rem]">
                Practice Real Interview Questions{" "}
                <span className="text-[#ff5a1f]">and Perform With Confidence</span>
              </h1>
              <p className="mt-6 max-w-[560px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Practice interview questions tailored to your target role, receive instant feedback
                on your answers, and improve your communication, structure, and confidence before
                every interview.
              </p>
              <button
                {...getButtonProps()}
                onClick={() => handleCTAClick("Start Interview Practice", "interview_tips_hero")}
                className="mt-8 w-full sm:w-auto inline-flex h-[56px] min-w-[200px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#f05a20] px-9 text-[17px] font-medium text-white transition duration-200 hover:bg-[#dd4e16]"
              >
                Start Interview Practice
                <ArrowRight size={16} />
              </button>
              <ul className="mt-8 grid max-w-[560px] gap-x-6 gap-y-3 text-sm font-semibold text-[#0b0b0b] sm:grid-cols-2">
                {[
                  "Practice role-specific interview questions",
                  "Instant answer feedback",
                  "Improve communication & confidence",
                  "Track interview readiness",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check size={15} strokeWidth={3} className="mt-0.5 shrink-0 text-[#ff5a1f]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <ReadinessCard />
          </div>
        </section>

        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="mx-auto max-w-[760px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Everything You Need to Prepare for Interviews
              </h2>
              <p className="mx-auto mt-5 max-w-[620px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Practice realistic interview questions, improve your answers with actionable feedback, and walk into every interview with greater confidence.
              </p>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {featureCards.map((item) => {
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

        <section className="bg-[#fff7f3] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="mx-auto max-w-[760px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Helping Job Seekers Prepare for Better Interviews
              </h2>
              <p className="mx-auto mt-5 max-w-[620px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Practice consistently and track real improvement in every interview session
              </p>
            </div>
            <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {stats.map((stat) => (
                <article key={`${stat.value}-${stat.label}`} className="border-t-2 border-[#ff5a1f] pt-6">
                  <p className="text-[52px] font-bold leading-none tracking-[-0.04em] text-[#ff5a1f]">{stat.value}</p>
                  <p className="mt-3 text-xs font-bold uppercase tracking-[0.08em] text-[#0b0b0b]">{stat.label}</p>
                  <ul className="mt-5 space-y-2 text-sm font-medium leading-6 text-[#4a4a4a]">
                    {stat.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff5a1f]" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#fffefd] px-5 py-16 sm:py-24">
          <div className="mx-auto grid max-w-[1080px] gap-12 lg:grid-cols-[380px_1fr] lg:gap-20">
            <div className="lg:sticky lg:top-40 lg:self-start">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Who Can Benefit From Interview Practice?
              </h2>
              <p className="mt-5 text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Whether you&apos;re preparing for your first interview or your next leadership
                role, FlashFire helps you practice smarter and improve every answer.
              </p>
            </div>
            <ul className="border-t border-[#e9e2dc]">
              {audience.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="flex items-start gap-4 border-b border-[#e9e2dc] py-6 transition-colors hover:bg-[#fff7f3] sm:px-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fff0e9] text-[#ff5a1f]">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="text-[17px] font-bold leading-snug text-[#0b0b0b]">{item.title}</h3>
                      <p className="mt-1 text-sm font-medium leading-6 text-[#4a4a4a]">{item.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="bg-[#fffefd] px-5 pb-16 pt-0 sm:pb-24 sm:pt-0">
          <div className="mx-auto max-w-[1120px]">
            <div className="mx-auto max-w-[760px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Why Job Seekers Practice With FlashFire
              </h2>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              {benefits.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="flex items-start gap-5 rounded-[24px] border border-[#e9e2dc] bg-white p-7">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#ff5a1f] text-white">
                      <Icon size={22} />
                    </span>
                    <div>
                      <h3 className="text-xl font-bold leading-tight text-[#0b0b0b]">{item.title}</h3>
                      <p className="mt-2 text-sm font-medium leading-6 text-[#4a4a4a]">{item.desc}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#fffefd] px-5 pb-16 pt-0 sm:pb-24 sm:pt-0">
          <div className="mx-auto max-w-[900px]">
            <div className="mx-auto max-w-[760px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                FlashFire vs Practicing Alone
              </h2>
            </div>
            <div className="mt-12 overflow-hidden rounded-[24px] border border-[#e9e2dc] bg-white">
              <div className="grid grid-cols-2 text-[11px] font-bold uppercase tracking-[0.1em] sm:text-xs">
                <span className="px-4 py-4 text-[#6b7280] sm:px-8">Practicing Alone</span>
                <span className="bg-[#ff5a1f] px-4 py-4 text-white sm:px-8">FlashFire</span>
              </div>
              {comparisonRows.map((row) => (
                <div key={row.alone} className="grid grid-cols-2 border-t border-[#f3eeea] text-[13px] leading-6 sm:text-[15px]">
                  <p className="flex items-start gap-2 px-4 py-4 font-medium text-[#6b7280] sm:gap-3 sm:px-8">
                    <X size={16} className="mt-1 shrink-0 text-[#c4c8cf]" />
                    {row.alone}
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

        <section className="bg-[#fffefd] px-5 pb-16 pt-0 sm:pb-24 sm:pt-0">
          <div className="mx-auto max-w-[1080px]">
            <div className="mx-auto max-w-[760px] text-center">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0b0b0b] md:text-[2.4rem] xl:text-[46px]">
                Practice Interviews in 3 Simple Steps
              </h2>
              <p className="mx-auto mt-5 max-w-[620px] text-sm font-medium leading-6 text-[#4a4a4a] sm:text-base sm:leading-7">
                Choose your target role, answer interview questions, receive feedback, and keep improving until you&apos;re interview-ready.
              </p>
            </div>
            <ol className="mt-14 grid gap-5 md:grid-cols-3">
              {howItWorksSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <li key={step.title} className="rounded-[24px] bg-[#fff7f3] p-7">
                    <div className="flex items-center justify-between">
                      <p className="text-[56px] font-bold leading-none tracking-[-0.04em] text-[#ff5a1f]">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <Icon size={26} className="text-[#ff5a1f]" />
                    </div>
                    <h3 className="mt-8 text-[19px] font-bold leading-tight text-[#0b0b0b]">{step.title}</h3>
                    <p className="mt-3 text-sm font-medium leading-6 text-[#4a4a4a]">{step.desc}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <TestimonialVideoSection />

        <section id="faq" className={faqStyles.faqSection}>
          <div id="faq-header" className={faqStyles.header}>
            <h2>Frequently Asked Questions About Interview Practice</h2>
            <p>
              We get it, AI interview practice can sound complex. Here&apos;s everything explained,
              plain and simple.
            </p>
          </div>

          <div className={faqStyles.faqContainer}>
            {interviewFAQs.map((faq, index) => (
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
            <MessageSquareText className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 text-white/10 sm:h-64 sm:w-64" />
            <div className="relative mx-auto max-w-[720px]">
              <h2 className="text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] text-white md:text-[2.4rem] xl:text-[46px]">
                Ready for Your Next Interview?
              </h2>
              <p className="mx-auto mt-5 max-w-[560px] text-sm font-medium leading-6 text-white/90 sm:text-base sm:leading-7">
                Practice real interview questions, improve every answer with instant feedback, and
                walk into interviews with confidence.
              </p>
              <button
                {...getButtonProps()}
                onClick={() => handleCTAClick("Start Free Interview Practice", "interview_tips_final_cta")}
                className="mt-8 inline-flex min-h-[56px] items-center justify-center gap-2.5 rounded-full bg-white px-8 py-3 text-[16px] font-semibold text-[#c2410c] transition duration-200 hover:bg-[#fff0e8] sm:text-[17px]"
              >
                Start Free Interview Practice
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function ReadinessCard() {
  return (
    <div className="mx-auto w-full max-w-[460px] overflow-hidden rounded-[24px] border border-[#e9e2dc] bg-white shadow-[0_30px_70px_rgba(255,90,31,0.12)]">
      <div className="flex items-center justify-between gap-3 border-b border-[#f3eeea] bg-[#fff7f3] px-5 py-3.5">
        <h3 className="text-sm font-bold text-[#0b0b0b]">Track Your Interview Progress</h3>
        <span className="text-xs font-semibold text-[#6b7280]">Example</span>
      </div>
      <div className="px-5 py-5 sm:px-6">
        <p className="text-[13px] font-medium leading-6 text-[#4a4a4a]">
          Monitor your communication, confidence, answer quality, and interview readiness after
          every practice session.
        </p>
        <div className="mt-5 flex items-end justify-between">
          <span className="text-sm font-semibold text-[#0b0b0b]">Overall readiness</span>
          <span className="text-[32px] font-bold leading-none tracking-[-0.03em] text-[#ff5a1f]">72%</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#fff0e8]">
          <div className="h-full w-[72%] rounded-full bg-[#ff5a1f]" />
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          {[
            ["Communication", "Strong"],
            ["Problem Solving", "Good"],
            ["Confidence", "Average"],
            ["Structure", "Needs work"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl border border-[#f3eeea] bg-[#fff7f3] px-4 py-3">
              <p className="text-xs font-medium text-[#6b7280]">{label}</p>
              <p className="mt-1 text-sm font-bold text-[#0b0b0b]">{value}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 rounded-xl border border-[#f3eeea] px-4 py-3 text-[13px] font-medium leading-6 text-[#4a4a4a]">
          <strong className="text-[#ff5a1f]">AI Insight:</strong> Add more examples and metrics to
          improve interview performance.
        </p>
      </div>
    </div>
  );
}

function TestimonialVideoSection() {
  return (
    <>
      <div className="mt-[55px] md:mt-[70px]">
        <HomePageHappyUsers
          variant="pricing"
          heading="See How Job Seekers Improved Their Interview Performance"
          headingClassName="mb-10 max-w-[430px] text-[50px] font-black leading-[1.02] tracking-[-0.02em] text-white max-[1024px]:text-[40px] max-[768px]:mb-4 max-[768px]:max-w-[360px] max-[768px]:text-[34px] max-[480px]:text-[30px]"
          ctaLabel="Start Practicing Free"
        />
      </div>
      <HomePageHappyUsers variant="pricingVideos" />
    </>
  );
}
