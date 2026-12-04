"use client";

import Footer from "@/src/components/footer/footer";
import Navbar from "@/src/components/navbar/navbar";
import HomePageHappyUsers from "@/src/components/homePageHappyUsers/homePageHappyUsers";
import { Fragment, useCallback, useState, type ReactNode } from "react";
import { GTagUTM } from "@/src/utils/GTagUTM";
import { trackButtonClick, trackExternalLink, trackSignupIntent } from "@/src/utils/PostHogTracking";
import { WHATSAPP_SUPPORT_URL } from "@/src/utils/whatsapp";
import { useGeoBypass } from "@/src/utils/useGeoBypass";
import { ArrowRight, Check, Minus, Plus } from "lucide-react";

const steps = [
  {
    tag: "Setup",
    heading: "Tell us about your ideal job",
    description:
      "Choose your target role, preferred locations, salary expectations, and experience level so we can focus on opportunities that match your goals.",
  },
  {
    tag: "Optimize",
    heading: "Optimize Your Resume & LinkedIn",
    description:
      "We improve your resume for ATS systems and strengthen your LinkedIn profile to increase recruiter visibility.",
  },
  {
    tag: "Apply",
    heading: "We Apply to the Right Jobs for You",
    description:
      "Your applications are customized, targeted, and submitted automatically using optimized resumes and tailored responses. We also email recruiters and hiring managers on your behalf to follow up on your applications.",
  },
  {
    tag: "Track",
    heading: "Start Receiving Interview Calls",
    description:
      "Track every application, monitor recruiter responses, and continue improving your job search while preparing for interviews.",
  },
];

const differentiators = [
  {
    num: "01",
    title: "Visa-Aware Job Matching",
    desc: "Visa-aware matching for international students on OPT, CPT, STEM OPT, and H-1B timelines.",
  },
  {
    num: "02",
    title: "Automated Applications",
    desc: "Full-stack automation handles form filling, custom answers, and ATS-tailored resumes.",
  },
  {
    num: "03",
    title: "Human + Technology",
    desc: "Hybrid AI and human review so your profile is truly hire-ready.",
  },
  {
    num: "04",
    title: "Complete Job Search Dashboard",
    desc: "Transparent dashboard with success probabilities and recruiter response signals.",
  },
  {
    num: "05",
    title: "Daily Job Discovery",
    desc: "Daily sourcing across boards, company pages, and unlisted recruiter roles.",
  },
  {
    num: "06",
    title: "Interview Preparation Included",
    desc: "Built-in interview prep once calls start coming in.",
  },
];

const personas = [
  {
    num: "01",
    title: "International Students (OPT, CPT & H-1B)",
    desc: "Visa-aware matching for OPT, CPT, STEM OPT, and H-1B timelines, so every application is one you can actually accept.",
  },
  {
    num: "02",
    title: "Professionals Seeking New Opportunities",
    desc: "Candidates targeting new roles across tech, business, and operations.",
  },
  {
    num: "03",
    title: "Busy Professionals",
    desc: "People juggling a job search around a demanding schedule who need help staying consistent.",
  },
  {
    num: "04",
    title: "Career Switchers",
    desc: "Anyone repositioning their experience for a new role, industry, or career path.",
  },
  {
    num: "05",
    title: "Fresh Graduates",
    desc: "Graduates entering the job market who want a structured, guided application process.",
  },
  {
    num: "06",
    title: "Tech Professionals",
    desc: "Engineers and technical candidates targeting roles that match their specific skill set.",
  },
];

const flowStats = [
  { value: "300K+", label: "Applied" },
  { value: "AI", label: "Matched" },
  { value: "95%", label: "Called" },
  { value: "1wk", label: "Interview" },
];

const reasons = [
  {
    title: "Save hours every week",
    desc: "Stop searching and applying manually, we run the repetitive work in the background.",
  },
  {
    title: "Better Quality Applications",
    desc: "Every application is optimized for the role, not a generic resume blasted everywhere.",
  },
  {
    title: "Stay organized",
    desc: "Track every application in one dashboard, sorted by stage, never lose track of a lead.",
  },
  {
    title: "Interview ready",
    desc: "Resume optimization, applications, tracking, and interview prep, all in one place.",
  },
];

const comparisonRows = [
  { alone: "Search manually", flashfire: "Daily job discovery" },
  { alone: "Generic resume", flashfire: "ATS-optimized resume" },
  { alone: "Apply individually", flashfire: "Automated targeted applications" },
  { alone: "Difficult tracking", flashfire: "Centralized dashboard" },
  { alone: "No interview preparation", flashfire: "Built-in interview preparation" },
  { alone: "Time-consuming", flashfire: "Save hours every week" },
];

const resultsStats: { tag: string; value: string; label: string; note?: string }[] = [
  { tag: "Volume", value: "300K+", label: "Applications Submitted" },
  { tag: "Outcome", value: "50K+", label: "Interview Calls Generated" },
  { tag: "Efficiency", value: "10+", label: "Hours Saved Every Week", note: "per user, avg" },
  { tag: "Quality", value: "95%", label: "Resume Match Score" },
];

const faqs = [
  {
    q: "Does Flashfire really apply for jobs automatically?",
    a: "Yes. Flashfire handles sourcing, tailoring, form filling, submission, tracking, and follow-up workflows.",
  },
  {
    q: "Will Flashfire help me get interview calls?",
    a: "That is the core goal: targeted, optimized applications that are built to convert into recruiter conversations.",
  },
  {
    q: "Does Flashfire work for OPT/CPT students?",
    a: "Yes. Flashfire is built around visa-friendly matching for OPT, CPT, STEM OPT, and H-1B paths.",
  },
  {
    q: "How fast can I expect interview calls?",
    a: "Most students begin receiving responses within 2-6 weeks, depending on their profile, target roles, and market timing.",
  },
  {
    q: "Is Flashfire an AI job application tool or a full platform?",
    a: "It is a complete platform that combines job automation, resume optimization, LinkedIn optimization, and application tracking.",
  },
  {
    q: "How does FlashFire choose which jobs to apply for?",
    a: "FlashFire matches roles to your target title, location, experience level, and visa requirements, then ranks them by fit before applying.",
  },
  {
    q: "Can I customize my job preferences?",
    a: "Yes. You can update your target role, locations, salary expectations, and experience level at any time.",
  },
  {
    q: "Does FlashFire optimize my resume for every application?",
    a: "Yes. Each application uses a resume tailored and ATS-optimized for that specific role.",
  },
  {
    q: "Can I track every job application?",
    a: "Yes. Every application is logged in a centralized dashboard so you can see its status at a glance.",
  },
  {
    q: "Does FlashFire support international students?",
    a: "Yes. FlashFire is built around visa-aware matching for OPT, CPT, STEM OPT, and H-1B candidates.",
  },
  {
    q: "Can I use FlashFire if I already have a resume?",
    a: "Yes. We optimize your existing resume for ATS systems and tailor it further for each application.",
  },
  {
    q: "How quickly can I start getting interview calls?",
    a: "Most users start seeing interview calls within one to two weeks, depending on their profile and target roles.",
  },
  {
    q: "Does FlashFire help with interview preparation?",
    a: "Yes. Once interview calls start coming in, FlashFire includes built-in interview preparation support.",
  },
  {
    q: "Can I pause or update my applications anytime?",
    a: "Yes. You can pause, resume, or update your job preferences and applications whenever you need to.",
  },
  {
    q: "Is FlashFire suitable for experienced professionals?",
    a: "Yes. Experienced professionals and career switchers use FlashFire to target roles that match their background.",
  },
];

const shell = "mx-auto w-full max-w-[1180px] px-5 md:px-8";
const eyebrow = "text-[10px] font-bold uppercase tracking-[0.16em] text-[#9a6a55]";
const sectionHeading = "text-[1.8rem] font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-[2.35rem]";
const sectionIntro = "mt-4 max-w-[600px] text-[0.95rem] leading-7 text-[#6f625c]";
const primaryButton =
  "inline-flex min-h-[48px] items-center bg-[#17110f] px-7 text-sm font-bold text-white transition-colors hover:bg-[#d14310] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d14310] focus-visible:ring-offset-2";

/** Editorial row: numbered label on the left, section content on the right. */
function Row({ num, label, id, children }: { num: string; label?: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className={`${shell} grid gap-4 py-12 md:grid-cols-[170px_1fr] md:gap-8 md:py-16`}>
      <p className={`${eyebrow} md:pt-3`}>
        {num}
        {label ? ` — ${label}` : ""}
      </p>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="border-t border-[#eaddd4] py-5">
      <h3 className="flex items-center gap-2.5 text-[0.95rem] font-bold">
        <span className="h-2 w-2 shrink-0 bg-[#d14310]" aria-hidden="true" />
        {title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-[#6f625c]">{desc}</p>
    </div>
  );
}

export default function HowItWorks() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activePersona, setActivePersona] = useState<number>(0);
  const { getButtonProps } = useGeoBypass({
    onBypass: () => {
      // handled globally
    },
  });

  const handleGetStarted = useCallback((location: string) => {
    const getLocal = (key: string, fallback: string) =>
      typeof window !== "undefined" ? localStorage.getItem(key) || fallback : fallback;

    const utmSource = getLocal("utm_source", "WEBSITE");
    const utmMedium = getLocal("utm_medium", "How_It_Works_Page");
    const utmCampaign = getLocal("utm_campaign", "Website");

    GTagUTM({
      eventName: "sign_up_click",
      label: `${location}_Get_Started_Free`,
      utmParams: {
        utm_source: utmSource,
        utm_medium: utmMedium,
        utm_campaign: utmCampaign,
      },
    });

    trackButtonClick("Get Started Free", `${location}_cta`, "cta", {
      button_location: location,
      section: "how_it_works_page",
    });

    trackSignupIntent(`${location}_cta`, {
      signup_source: location,
      funnel_stage: "signup_intent",
    });

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("showStrategyCallCard"));
    }
  }, []);

  const handleTalkToExpertClick = (buttonLocation: string) => {
    const utmSource =
      typeof window !== "undefined"
        ? localStorage.getItem("utm_source") || "WEBSITE"
        : "WEBSITE";
    const utmMedium =
      typeof window !== "undefined"
        ? localStorage.getItem("utm_medium") || `Website_How_It_Works_${buttonLocation}`
        : `Website_How_It_Works_${buttonLocation}`;
    const utmCampaign =
      typeof window !== "undefined"
        ? localStorage.getItem("utm_campaign") || "Website"
        : "Website";

    GTagUTM({
      eventName: "whatsapp_support_click",
      label: `How_It_Works_Talk_To_Expert_${buttonLocation}`,
      utmParams: { utm_source: utmSource, utm_medium: utmMedium, utm_campaign: utmCampaign },
    });

    trackButtonClick("Talk to an Expert", "how_it_works_cta", "cta", {
      button_location: `how_it_works_${buttonLocation}`,
      section: "how_it_works",
    });
    trackExternalLink(WHATSAPP_SUPPORT_URL, "Talk to an Expert", "how_it_works_cta", {
      link_type: "whatsapp_support",
      contact_method: "whatsapp",
      source: `how_it_works_${buttonLocation}`,
    });

    window.open(WHATSAPP_SUPPORT_URL, "_blank");
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <div className="min-h-screen bg-[#fdf3ec] text-[#17110f]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />

      <main className="w-full overflow-hidden">
        {/* Hero */}
        <section className={`${shell} grid gap-10 py-14 md:py-20 lg:grid-cols-[1.7fr_1fr] lg:gap-14`}>
          <div className="min-w-0">
            <h1 className="max-w-[720px] text-[2.4rem] font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-[3.2rem] lg:text-[4rem]">
              Land More Interview{" "}
              <span className="bg-[linear-gradient(transparent_55%,#ffc9a8_55%,#ffc9a8_92%,transparent_92%)]">
                Without
              </span>{" "}
              Spending Hours <span className="text-[#d14310]">Applying</span>
            </h1>
            <p className="mt-6 max-w-[560px] text-[0.95rem] leading-7 text-[#6f625c] sm:text-[1.05rem]">
              FlashFire helps you find relevant jobs, optimize your resume, submit high-quality
              applications, and track every opportunity, so you spend less time applying and more
              time preparing for interviews.
            </p>

            <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <button
                {...getButtonProps()}
                onClick={() => handleGetStarted("hero_primary")}
                className={primaryButton}
              >
                Get Started Free
              </button>
              <button
                onClick={() => handleTalkToExpertClick("hero_secondary")}
                className="inline-flex items-center gap-2 border-b border-[#d14310] pb-1 text-sm font-bold transition-colors hover:text-[#d14310]"
              >
                Book a Free Career Call
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="min-w-0 border-t border-[#eaddd4] pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div className="flex items-center justify-between">
              <span className={eyebrow}>Application flow</span>
              <span className={`${eyebrow} inline-flex items-center gap-1.5`}>
                <span className="h-2 w-2 rounded-full bg-[#ffb020]" />
                Live
              </span>
            </div>
            <dl className="mt-4">
              {flowStats.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-4 border-b border-[#eaddd4] py-4"
                >
                  <dt className="text-[1.6rem] font-extrabold tracking-[-0.02em]">{item.value}</dt>
                  <dd className="text-sm text-[#6f625c]">{item.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Band */}
        <div className="overflow-hidden whitespace-nowrap bg-[#17110f] py-3.5 text-white">
          <p className="sr-only">No manual searching. No repetitive forms.</p>
          <div className="flex justify-center gap-6" aria-hidden="true">
            {Array.from({ length: 4 }).map((_, i) => (
              <span
                key={i}
                className="inline-flex shrink-0 items-center gap-6 text-[11px] font-bold uppercase tracking-[0.12em]"
              >
                No manual searching.
                <span className="h-1.5 w-1.5 rotate-45 bg-[#d14310]" />
                No repetitive forms.
                <span className="h-1.5 w-1.5 rotate-45 bg-[#d14310]" />
              </span>
            ))}
          </div>
        </div>

        {/* 01 - Steps */}
        <Row num="01">
          <h2 className={sectionHeading}>How FlashFire Helps You Land Interviews</h2>
          <p className={sectionIntro}>
            Your dedicated job search workflow, from resume optimization to interview calls, all
            managed in one place.
          </p>
          <ol className="mt-8 border-b border-[#b9aaa1]">
            {steps.map((step, index) => (
              <li
                key={step.heading}
                className="grid grid-cols-[52px_1fr] gap-x-4 border-t border-[#eaddd4] py-6 md:grid-cols-[72px_1fr_1fr] md:gap-x-6"
              >
                <span className="text-[1.7rem] font-extrabold leading-none text-[#d14310] md:text-[2rem]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className={eyebrow}>{step.tag}</p>
                  <h3 className="mt-1.5 text-[1.05rem] font-bold leading-snug">{step.heading}</h3>
                </div>
                <p className="col-start-2 mt-2 text-sm leading-6 text-[#6f625c] md:col-start-3 md:mt-0">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Row>

        {/* 02 - Demo video */}
        <Row num="02">
          <h2 className={sectionHeading}>See Your Entire Job Search Automated</h2>
          <p className={sectionIntro}>
            Watch how FlashFire finds jobs, customizes applications, submits them automatically,
            and tracks every opportunity.
          </p>
          <button
            onClick={() => handleTalkToExpertClick("demo_cta")}
            className={`${primaryButton} mt-6`}
          >
            Talk to an Expert
          </button>
          <div className="mt-8 border border-[#eaddd4] bg-white p-2">
            <video
              className="block aspect-video w-full object-cover"
              controls
              autoPlay
              muted
              loop
              playsInline
            >
              <source src="/videos/ii.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </Row>

        {/* 03 - Features */}
        <Row num="03">
          <h2 className={sectionHeading}>Everything You Need to Land More Interviews</h2>
          <div className="mt-8 grid gap-x-8 border-b border-[#b9aaa1] sm:grid-cols-2">
            {differentiators.map((item) => (
              <Feature key={item.title} title={item.title} desc={item.desc} />
            ))}
          </div>
          <button
            onClick={() => handleTalkToExpertClick("why_flashfire")}
            className={`${primaryButton} mt-8`}
          >
            Talk to an Expert
          </button>
        </Row>

        {/* 04 - Why */}
        <Row num="04" label="Why FlashFire">
          <h2 className={sectionHeading}>Why Job Seekers Choose FlashFire</h2>
          <p className={sectionIntro}>
            Four ways FlashFire replaces the busywork of a job search with a system that
            actually gets you interviews.
          </p>
          <div className="mt-8 grid gap-x-8 border-b border-[#b9aaa1] sm:grid-cols-2">
            {reasons.map((item) => (
              <Feature key={item.title} title={item.title} desc={item.desc} />
            ))}
          </div>
        </Row>

        {/* 05 - Comparison */}
        <Row num="05">
          <h2 className={sectionHeading}>
            Applying on Your Own <span className="text-[#d14310]">vs</span> FlashFire
          </h2>
          <table className="mt-8 w-full table-fixed border-collapse text-left text-[0.8rem] sm:text-sm">
            <thead>
              <tr className="border-b border-[#b9aaa1]">
                <th scope="col" className={`${eyebrow} py-3 pr-4`}>Applying Alone</th>
                <th scope="col" className={`${eyebrow} py-3 pl-2 !text-[#17110f]`}>FlashFire</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.alone} className="border-b border-[#eaddd4]">
                  <td className="py-4 pr-4 text-[#8d7f78]">{row.alone}</td>
                  <td className="py-4 pl-2 font-semibold">{row.flashfire}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Row>

        {/* Results band */}
        <section className="bg-[#17110f] py-14 text-white md:py-16">
          <div className={shell}>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#ff8a5c]">
              Real Results
            </p>
            <h2 className="mt-3 text-[1.6rem] font-extrabold leading-tight tracking-[-0.02em] sm:text-[2rem]">
              Helping Job Seekers Get More Interviews
            </h2>
            <div className="mt-10 grid grid-cols-2 gap-y-8 lg:grid-cols-4">
              {resultsStats.map((stat) => (
                <div key={stat.label} className="border-l border-white/10 px-4 sm:px-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/40">
                    {stat.tag}
                  </p>
                  <p className="mt-2 text-[2.2rem] font-extrabold leading-none tracking-[-0.03em] sm:text-[3rem]">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-xs text-white/60 sm:text-sm">
                    {stat.label}
                    {stat.note ? `, ${stat.note}` : ""}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 06 - Who it's for */}
        <Row num="06">
          <h2 className={sectionHeading}>
            <span className="text-[#d14310]">Who</span> Can Benefit From FlashFire?
          </h2>
          <p className={sectionIntro}>
            Whether you&apos;re applying for your first job or your next leadership role,
            FlashFire helps you <strong className="text-[#17110f]">apply smarter</strong> and get{" "}
            <strong className="text-[#17110f]">more interviews</strong>.
          </p>
          <p className={`${sectionIntro} !mt-1`}>
            This isn&apos;t another job board. It&apos;s an execution engine for people who want
            outcomes.
          </p>
          <div className="mt-8 text-[1.15rem] font-semibold leading-[1.7] sm:text-[1.5rem]">
            {personas.map((persona, index) => (
              <Fragment key={persona.num}>
                <button
                  type="button"
                  onClick={() => setActivePersona(index)}
                  aria-pressed={activePersona === index}
                  className={`text-left transition-colors hover:text-[#d14310] ${
                    activePersona === index
                      ? "text-[#d14310] underline decoration-2 underline-offset-4"
                      : ""
                  }`}
                >
                  {persona.title}
                </button>
                {index < personas.length - 1 && <span className="mx-2 text-[#d14310]">/</span>}
              </Fragment>
            ))}
          </div>
          <p className={sectionIntro} aria-live="polite">
            {personas[activePersona].desc}
          </p>
        </Row>

        <HomePageHappyUsers
          variant="pricing"
          heading="See How Job Seekers Landed More Interviews"
          headingClassName="mb-[560px] max-w-[430px] text-[38px] font-black leading-[1.1] tracking-[-0.02em] text-white max-[1024px]:mb-[420px] max-[1024px]:text-[32px] max-[768px]:mb-4 max-[768px]:max-w-[360px] max-[768px]:text-[28px] max-[480px]:text-[24px]"
          ctaLabel="Start Your Job Search"
        />

        {/* 07 - FAQ */}
        <Row num="07" id="faq">
          <h2 className={sectionHeading}>
            FAQs About Our <span className="text-[#d14310]">AI Job Application</span> Platform
            &amp; Auto-Apply Features
          </h2>
          <p className={sectionIntro}>
            We get it, AI job search can sound complex. Here&apos;s everything explained, plain
            and simple.
          </p>
          <div className="mt-8 border-b border-[#eaddd4]">
            {faqs.map((faq, index) => {
              const isActive = activeFaq === index;

              return (
                <div key={faq.q} className="border-t border-[#eaddd4]">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-[0.95rem] font-bold"
                    onClick={() => setActiveFaq(isActive ? null : index)}
                    aria-expanded={isActive}
                  >
                    <span>{faq.q}</span>
                    <span className="shrink-0 text-[#d14310]">
                      {isActive ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  {isActive && <p className="pb-5 text-sm leading-6 text-[#6f625c]">{faq.a}</p>}
                </div>
              );
            })}
          </div>
        </Row>

        {/* Final CTA */}
        <section className="bg-[#17110f] py-16 text-white md:py-20">
          <div className={shell}>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#ff8a5c]">
              Start Today
            </p>
            <h2 className="mt-3 max-w-[640px] text-[2rem] font-extrabold leading-[1.08] tracking-[-0.03em] md:text-[3rem]">
              Ready to Land More Interviews?
            </h2>
            <p className="mt-4 max-w-[520px] text-[0.95rem] leading-7 text-white/65">
              Optimize your resume, automate job applications, track every opportunity, and
              prepare for interviews, all from one platform.
            </p>
            <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <button
                {...getButtonProps()}
                onClick={() => handleGetStarted("final_cta")}
                className="inline-flex min-h-[48px] items-center bg-[#d14310] px-7 text-sm font-bold text-white transition-colors hover:bg-[#b93a0d]"
              >
                Get Started Free
              </button>
              <button
                onClick={() => handleTalkToExpertClick("final_cta")}
                className="inline-flex items-center gap-2 border-b border-[#d14310] pb-1 text-sm font-bold"
              >
                Talk to an Expert
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {["No credit card required", "Free to start", "Quick onboarding"].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5 text-xs text-white/70">
                  <Check className="h-3.5 w-3.5 text-[#ff8a5c]" strokeWidth={3} />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
