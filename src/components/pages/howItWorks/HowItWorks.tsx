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

const shell = "mx-auto w-full max-w-[1100px] px-5 sm:px-6 md:px-8";
const gradientText = "bg-gradient-to-r from-[#d84a22] via-[#f05a23] to-[#ff7a2a] bg-clip-text text-transparent";
const eyebrow = "text-[11px] font-bold uppercase tracking-[0.14em] text-[#545b65]";
const sectionHeading = "mx-auto max-w-[800px] text-center font-bold leading-[110%] tracking-[-0.03em] text-[1.75rem] min-[769px]:text-[2.4rem] min-[1025px]:text-[50.84px]";
const sectionIntro = "mx-auto mt-4 max-w-[640px] text-center text-[15px] font-medium leading-[145%] tracking-[-0.02em] md:text-[20px] md:leading-[139%]";
const primaryButton =
  "inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#ff5a1f] px-7 text-[15px] font-bold text-white transition-colors hover:bg-[#e04d18] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff5a1f] focus-visible:ring-offset-2";
const frame = "border-[6px] border-[#fcf9f7] bg-[#fcf9f7]";

function Section({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <section id={id} className={`${shell} py-12 md:py-16 lg:py-20`}>
      {children}
    </section>
  );
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="bg-white p-5 md:p-6">
      <h3 className="text-[20px] font-bold leading-[1.15] tracking-[-0.02em]">{title}</h3>
      <p className="mt-2 text-[15px] font-medium leading-[1.6] text-[#545b65]">{desc}</p>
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
    <div className="min-h-screen bg-[#fffefd] font-['Satoshi',sans-serif] text-[#02060A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />

      <main className="w-full overflow-hidden">
        {/* Hero */}
        <section className={`${shell} grid gap-10 py-14 md:py-20 lg:grid-cols-[1.7fr_1fr] lg:gap-14`}>
          <div className="min-w-0">
            <h1 className="max-w-[720px] text-[2.1rem] font-bold leading-[110%] tracking-[-0.03em] sm:text-[2.8rem] lg:text-[3.6rem]">
              Land More Interview{" "}
              Without Spending Hours <span className={gradientText}>Applying</span>
            </h1>
            <p className="mt-6 max-w-[560px] text-[15px] font-medium leading-[1.6] text-[#545b65] md:text-[18px]">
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
                className="inline-flex items-center gap-2 border-b border-[#ff5a1f] pb-1 text-sm font-bold transition-colors hover:text-[#ff5a1f]"
              >
                Book a Free Career Call
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className={`min-w-0 self-center ${frame}`}>
            <div className="bg-white p-5 md:p-6">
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
                  className="flex items-baseline justify-between gap-4 border-b border-[#f0e2da] py-4"
                >
                  <dt className="text-[1.6rem] font-bold tracking-[-0.02em]">{item.value}</dt>
                  <dd className="text-sm text-[#545b65]">{item.label}</dd>
                </div>
              ))}
            </dl>
            </div>
          </div>
        </section>

        {/* Band */}
        <div className="overflow-hidden whitespace-nowrap bg-[#ff5a1f] py-3.5 text-white">
          <p className="sr-only">No manual searching. No repetitive forms.</p>
          <div className="flex justify-center gap-6" aria-hidden="true">
            {Array.from({ length: 4 }).map((_, i) => (
              <span
                key={i}
                className="inline-flex shrink-0 items-center gap-6 text-[11px] font-bold uppercase tracking-[0.12em]"
              >
                No manual searching.
                <span className="h-1.5 w-1.5 rotate-45 bg-white" />
                No repetitive forms.
                <span className="h-1.5 w-1.5 rotate-45 bg-white" />
              </span>
            ))}
          </div>
        </div>

        {/* Steps */}
        <Section>
          <h2 className={sectionHeading}>How FlashFire Helps You Land Interviews</h2>
          <p className={sectionIntro}>
            Your dedicated job search workflow, from resume optimization to interview calls, all
            managed in one place.
          </p>
          <ol className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4">
            {steps.map((step, index) => (
              <li key={step.heading} className={frame}>
                <div className="h-full bg-white p-5 md:p-6">
                  <p className="mb-4 text-[22px] font-bold leading-none tracking-[-0.02em] md:text-[28px]">
                    <span className={gradientText}>\\ STEP {index + 1}</span>
                  </p>
                  <p className={eyebrow}>{step.tag}</p>
                  <h3 className="mb-2 mt-2 text-[20px] font-bold leading-[1.15] tracking-[-0.02em] md:text-[24px]">
                    {step.heading}
                  </h3>
                  <p className="text-[15px] font-medium leading-[1.6] text-[#545b65]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* Demo video */}
        <Section>
          <h2 className={sectionHeading}>See Your Entire Job Search Automated</h2>
          <p className={sectionIntro}>
            Watch how FlashFire finds jobs, customizes applications, submits them automatically,
            and tracks every opportunity.
          </p>
          <button
            onClick={() => handleTalkToExpertClick("demo_cta")}
            className={`${primaryButton} mx-auto mt-7 !flex w-fit`}
          >
            Talk to an Expert
          </button>
          <div className="mt-10 border-[6px] border-[#fcf9f7] bg-white">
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
        </Section>

        {/* Features */}
        <Section>
          <h2 className={sectionHeading}>Everything You Need to Land More Interviews</h2>
          <div className={`mt-10 grid gap-[6px] sm:grid-cols-2 ${frame}`}>
            {differentiators.map((item) => (
              <Feature key={item.title} title={item.title} desc={item.desc} />
            ))}
          </div>
          <button
            onClick={() => handleTalkToExpertClick("why_flashfire")}
            className={`${primaryButton} mx-auto mt-8 !flex w-fit`}
          >
            Talk to an Expert
          </button>
        </Section>

        {/* Why FlashFire */}
        <Section>
          <h2 className={sectionHeading}>Why Job Seekers Choose FlashFire</h2>
          <p className={sectionIntro}>
            Four ways FlashFire replaces the busywork of a job search with a system that
            actually gets you interviews.
          </p>
          <div className={`mt-10 grid gap-[6px] sm:grid-cols-2 ${frame}`}>
            {reasons.map((item) => (
              <Feature key={item.title} title={item.title} desc={item.desc} />
            ))}
          </div>
        </Section>

        {/* Comparison */}
        <Section>
          <h2 className={sectionHeading}>
            Applying on Your Own <span className="text-[#ff5a1f]">vs</span> FlashFire
          </h2>
          <table className={`mt-10 w-full table-fixed border-separate border-spacing-[3px] text-left text-[0.8rem] sm:text-sm md:border-spacing-[6px] ${frame} !border-0`}>
            <thead>
              <tr>
                <th scope="col" className="bg-white px-3 py-4 text-[0.85rem] font-bold md:px-6 md:text-lg">Applying Alone</th>
                <th scope="col" className="bg-[#ff5a1f] px-3 py-4 text-[0.85rem] font-bold text-white md:px-6 md:text-lg">FlashFire</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.alone}>
                  <td className="bg-white px-3 py-4 font-medium text-[#545b65] md:px-6">{row.alone}</td>
                  <td className="bg-[#fffaf7] px-3 py-4 font-medium text-[#24272d] md:px-6">{row.flashfire}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>

        {/* Results */}
        <Section>
          <p className="text-center text-[11px] font-bold uppercase tracking-[0.16em] text-[#ff5a1f]">
            Real Results
          </p>
          <h2 className={`${sectionHeading} mt-3`}>Helping Job Seekers Get More Interviews</h2>
          <div className={`mt-10 grid grid-cols-2 gap-[6px] lg:grid-cols-4 ${frame}`}>
            {resultsStats.map((stat) => (
              <div key={stat.label} className="bg-white p-5 text-center md:p-6">
                <p className={eyebrow}>{stat.tag}</p>
                <p className={`mt-3 text-[2.2rem] font-bold leading-none tracking-[-0.03em] sm:text-[3rem] ${gradientText}`}>
                  {stat.value}
                </p>
                <p className="mt-3 text-[13px] font-medium text-[#545b65] sm:text-[15px]">
                  {stat.label}
                  {stat.note ? `, ${stat.note}` : ""}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* Who it's for */}
        <Section>
          <h2 className={sectionHeading}>
            <span className="text-[#ff5a1f]">Who</span> Can Benefit From FlashFire?
          </h2>
          <p className={sectionIntro}>
            Whether you&apos;re applying for your first job or your next leadership role,
            FlashFire helps you <strong className="text-[#02060A]">apply smarter</strong> and get{" "}
            <strong className="text-[#02060A]">more interviews</strong>.
          </p>
          <p className={`${sectionIntro} !mt-1`}>
            This isn&apos;t another job board. It&apos;s an execution engine for people who want
            outcomes.
          </p>
          <div className="mt-8 text-center text-[1.15rem] font-bold leading-[1.7] sm:text-[1.5rem]">
            {personas.map((persona, index) => (
              <Fragment key={persona.num}>
                <button
                  type="button"
                  onClick={() => setActivePersona(index)}
                  aria-pressed={activePersona === index}
                  className={`text-left transition-colors hover:text-[#ff5a1f] ${
                    activePersona === index
                      ? "text-[#ff5a1f] underline decoration-2 underline-offset-4"
                      : ""
                  }`}
                >
                  {persona.title}
                </button>
                {index < personas.length - 1 && <span className="mx-2 text-[#ff5a1f]">/</span>}
              </Fragment>
            ))}
          </div>
          <p className={sectionIntro} aria-live="polite">
            {personas[activePersona].desc}
          </p>
        </Section>

        <HomePageHappyUsers
          variant="pricing"
          heading="See How Job Seekers Landed More Interviews"
          headingClassName="mb-[560px] max-w-[430px] text-[38px] font-black leading-[1.1] tracking-[-0.02em] text-white max-[1024px]:mb-[420px] max-[1024px]:text-[32px] max-[768px]:mb-4 max-[768px]:max-w-[360px] max-[768px]:text-[28px] max-[480px]:text-[24px]"
          ctaLabel="Start Your Job Search"
        />

        {/* FAQ */}
        <Section id="faq">
          <h2 className={sectionHeading}>
            FAQs About Our <span className="text-[#ff5a1f]">AI Job Application</span> Platform
            &amp; Auto-Apply Features
          </h2>
          <p className={sectionIntro}>
            We get it, AI job search can sound complex. Here&apos;s everything explained, plain
            and simple.
          </p>
          <div className="mt-10 border-b border-[#f0e2da]">
            {faqs.map((faq, index) => {
              const isActive = activeFaq === index;

              return (
                <div key={faq.q} className="border-t border-[#f0e2da]">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-[0.95rem] font-bold"
                    onClick={() => setActiveFaq(isActive ? null : index)}
                    aria-expanded={isActive}
                  >
                    <span>{faq.q}</span>
                    <span className="shrink-0 text-[#ff5a1f]">
                      {isActive ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  {isActive && <p className="pb-5 text-sm leading-6 text-[#545b65]">{faq.a}</p>}
                </div>
              );
            })}
          </div>
        </Section>

        {/* Final CTA */}
        <section className="bg-[#fffaf7] py-16 text-center md:py-20">
          <div className={shell}>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#ff5a1f]">
              Start Today
            </p>
            <h2 className="mx-auto mt-3 max-w-[800px] font-bold leading-[110%] tracking-[-0.03em] text-[1.75rem] min-[769px]:text-[2.4rem] min-[1025px]:text-[50.84px]">
              Ready to Land More Interviews?
            </h2>
            <p className="mx-auto mt-4 max-w-[560px] text-[15px] font-medium leading-[1.6] text-[#545b65] md:text-[18px]">
              Optimize your resume, automate job applications, track every opportunity, and
              prepare for interviews, all from one platform.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-5 sm:flex-row">
              <button
                {...getButtonProps()}
                onClick={() => handleGetStarted("final_cta")}
                className={primaryButton}
              >
                Get Started Free
              </button>
              <button
                onClick={() => handleTalkToExpertClick("final_cta")}
                className="inline-flex items-center gap-2 border-b border-[#ff5a1f] pb-1 text-sm font-bold"
              >
                Talk to an Expert
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2">
              {["No credit card required", "Free to start", "Quick onboarding"].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5 text-xs font-medium text-[#545b65]">
                  <Check className="h-3.5 w-3.5 text-[#ff5a1f]" strokeWidth={3} />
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
