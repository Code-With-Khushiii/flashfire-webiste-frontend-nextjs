"use client"

import { memo, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import type { IconType } from "react-icons"
import {
  FaBolt,
  FaBrain,
  FaBullseye,
  FaChartBar,
  FaFileAlt,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa"
import { ArrowRight, Flame, Globe, GraduationCap, Target } from "lucide-react"
import { questionsData } from "@/src/data/questionsData"
import HomePageFAQClient from "@/src/components/homePageFAQ/homePageFAQClient"
import FlashfireLogo from "@/src/components/FlashfireLogo"
import { trackButtonClick, trackSignupIntent } from "@/src/utils/PostHogTracking"
import { getEUCountryName, getLocalePrefix, stripLocalePrefix, localizeHref } from "@/src/utils/locale";

type FeatureItem = {
  title: string
  description: string
  icon: IconType
  href: string
}

const features: FeatureItem[] = [
  {
    title: "AI-Powered Matching",
    description:
      "For each and every application, your base resume is automatically optimized to the job description with ATS-friendly keywords and skills.",
    icon: FaBrain,
    href: "/features/automated-job-applications",
  },
  {
    title: "Dynamic Resume Optimization",
    description:
      "We build your base resume from scratch and tailor it for each job, making it ATS-friendly and recruiter-visible. We also provide you with a personalized job strategy for US, Canada, UK, Australia & Europe roles.",
    icon: FaFileAlt,
    href: "/features/ats-resume-optimizer",
  },
  {
    title: "LinkedIn Profile Optimization",
    description:
      "We professionally optimize your LinkedIn profile to boost recruiter visibility and align with your job search goals. It also includes a personalized job strategy for US, Canada, UK, Australia & Europe roles.",
    icon: FaLinkedin,
    href: "/features/linkedin-profile-optimization-tool",
  },
  {
    title: "Precision Targeting",
    description:
      "We only apply to jobs that fit your pay, location, company size, and career goals - and only to jobs posted in the last 24-48 hours.",
    icon: FaBullseye,
    href: "/features/ai-job-targeting",
  },
  {
    title: "Lightning Fast Applications",
    description:
      "A dedicated team of 4-5 people handles your job hunt, applying to 1200+ roles in 6-7 weeks. We'll keep you posted with every update in a WhatsApp group made just for you.",
    icon: FaBolt,
    href: "/features/job-application-tracker",
  },
  {
    title: "Dashboard & Analytics",
    description:
      "Access a personalized dashboard to track applications, monitor success rates, and get real-time insights to improve your job search strategy.",
    icon: FaChartBar,
    href: "/features/dashboard-analytics",
  },
]

const steps = [
  {
    id: 1,
    subtitle: "You share your goals.",
    description:
      "Tell us what you are aiming for, your dream role, location, and experience. We learn your story so we can find the right opportunities for you.",
  },
  {
    id: 2,
    subtitle: "We build your winning profile.",
    description:
      "We create ATS-optimized resumes and optimize LinkedIn profiles so your applications pass filters and rank higher in recruiter searches.",
  },
  {
    id: 3,
    subtitle: "Flashfire AI Applies for Jobs Automatically on Your Behalf",
    description:
      "Our AI job application tool automatically submits targeted applications to 1000+ curated roles using role-specific resumes and custom answers.",
  },
  {
    id: 4,
    subtitle: "You start getting interview calls.",
    description:
      "As applications go out, you start getting real calls from real recruiters. We track, follow up, and optimize every step so you can focus on preparing.",
  },
]

const MARKET_PERSONA_TITLE = "U.S., U.K., Europe, Canada & Australia Job Seekers"

const personas = [
  {
    title: "International Students",
    desc: "Students and new graduates who need a faster way to reach relevant companies without spending every night filling out forms.",
  },
  {
    title: MARKET_PERSONA_TITLE,
    desc: "Candidates targeting U.S., U.K., European, Canada & Australia-based roles across tech, business, and operations.",
  },
  {
    title: "Burnt-Out Applicants",
    desc: "Job seekers tired of manual applications, repeated resume edits, and low response rates.",
  },
  {
    title: "Results-Driven Users",
    desc: "People who want a focused job application system built around interview calls, not vanity activity.",
  },
]

const personaIcons = [GraduationCap, Globe, Flame, Target]

const eyebrowClass =
  "inline-flex min-h-[30px] items-center justify-center rounded-full border border-[#f3eeea] bg-white px-4 text-[11px] font-bold uppercase tracking-[0.08em] text-[#ff5a1f]"
const headingClass =
  "text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.035em] md:text-[2.4rem] xl:text-[50.84px]"
const introClass =
  "mx-auto mt-4 max-w-[680px] text-[15px] font-medium leading-[1.6] text-[#4a4a4a] md:text-[20px]"
const primaryButtonClass =
  "inline-flex h-[56px] min-w-[200px] items-center justify-center gap-2.5 rounded-full bg-[#f05a20] px-9 text-[17px] font-medium text-white outline-none transition duration-200 hover:bg-[#dd4e16] focus-visible:ring-2 focus-visible:ring-[#ff5a1f] focus-visible:ring-offset-2"
const cardClass = "rounded-[24px] border border-[#f3eeea] bg-white"
const iconClass =
  "flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fff1e9] text-[#ff5a1f]"

function Features() {
  const pathname = usePathname()
  const router = useRouter()

  const prefix = getLocalePrefix(pathname)

  const getHref = (href: string) => {
    if (href.startsWith("http")) return href
    return `${prefix}${href}`
  }

  const faqData = useMemo(() => questionsData.slice(0, 6), [])

  // EU trees name their own country instead of the generic market list.
  const euCountry = getEUCountryName(pathname)
  const featureItems = useMemo(
    () =>
      euCountry
        ? features.map((item) => ({
            ...item,
            description: item.description.replace("US, Canada, UK, Australia & Europe roles", `${euCountry} roles`),
          }))
        : features,
    [euCountry]
  )
  const personaItems = useMemo(
    () =>
      euCountry
        ? personas.map((item) =>
            item.title === MARKET_PERSONA_TITLE
              ? {
                  title: `${euCountry} Job Seekers`,
                  desc: `Candidates targeting ${euCountry}-based roles across tech, business, and operations.`,
                }
              : item
          )
        : personas,
    [euCountry]
  )

  const handleWhatsAppClick = () => {
    const phoneNumber = "919817349846"
    const message = encodeURIComponent(
      "Hi! I'm interested in Flashfire's AI-powered job search automation. Can you help me get started?",
    )
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank")
  }

  const handleGetStarted = () => {
    try {
      trackButtonClick("Get Started Today", "features_cta", "cta", {
        button_location: "features_footer_section",
        section: "features_footer",
      })
      trackSignupIntent("features_cta", {
        signup_source: "features_footer_button",
        funnel_stage: "signup_intent",
      })
    } catch (trackError) {
      console.error("Tracking error:", trackError)
    }

    const currentPath = pathname || (typeof window !== "undefined" ? window.location.pathname : "")
    const normalizedPath = currentPath.split("?")[0]
    const basePath = stripLocalePrefix(normalizedPath)
    const isOnFeatures = basePath === "/feature" || basePath === "/features"
    const isAlreadyOnGetMeInterview =
      stripLocalePrefix(normalizedPath) === "/get-me-interview"

    if (isAlreadyOnGetMeInterview) {
      const currentScrollY = typeof window !== "undefined" ? window.scrollY : 0

      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("showStrategyCallCard"))
      }

      requestAnimationFrame(() => {
        window.scrollTo({ top: currentScrollY, behavior: "instant" })
        requestAnimationFrame(() => {
          window.scrollTo({ top: currentScrollY, behavior: "instant" })
          setTimeout(() => {
            window.scrollTo({ top: currentScrollY, behavior: "instant" })
          }, 50)
        })
      })

      return
    }

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("showStrategyCallCard"))
    }

    if (isOnFeatures) {
      if (typeof window !== "undefined") {
        sessionStorage.setItem("previousPageBeforeGetMeInterview", "/features")
        sessionStorage.setItem("preserveScrollPosition", window.scrollY.toString())
      }

      const targetPath = localizeHref("/get-me-interview", normalizedPath)
      router.replace(targetPath)
      return
    }

    if (typeof window !== "undefined") {
      sessionStorage.setItem("preserveScrollPosition", window.scrollY.toString())
    }

    router.push("/get-me-interview")
  }

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.flashfirejobs.com/#organization",
    name: "Flashfirejobs",
    url: "https://www.flashfirejobs.com/",
    logo: "https://www.flashfirejobs.com/favicon.ico",
    description:
      "Flashfire is an AI-powered job search platform helping candidates get interview calls faster through intelligent job matching and automation.",
    sameAs: [
      "https://www.instagram.com/flashfirejobs/",
      "https://www.youtube.com/@flashfireindia",
      "https://www.linkedin.com/company/flashfire-pvt-ltd/",
    ],
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Why Are We The Best Job Hunting Site To Find Opportunities Quickly?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Because we don't just show jobs, we apply to them for you. You skip browsing, resume editing, and forms. We do it all.",
        },
      },
      {
        "@type": "Question",
        name: "How Does AI Job Search Improve My Chances Of Finding Relevant Positions?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our AI scans thousands of listings and matches them to your profile. It also optimizes your resume with keywords hiring managers and ATS systems are looking for.",
        },
      },
      {
        "@type": "Question",
        name: "Can AI Job Application Tools Help Me Apply For Jobs Faster?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. AI job application tools automate form filling, resume tailoring, and submission, letting you apply to hundreds of jobs in the time it takes to manually apply to one.",
        },
      },
    ],
  }

  return (
    <div className="feature-sections min-h-screen bg-[#fffefd] font-['Satoshi',sans-serif] text-[#0b0b0b]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <header className="px-5 pb-12 pt-16 text-center md:pb-16 md:pt-24">
        <div className="mx-auto flex max-w-[1100px] flex-col items-center">
          <span className={eyebrowClass}>AI-Powered Job Automation Platform</span>
          <h1 className="mt-6 max-w-[1000px] text-[2.25rem] font-bold leading-[1.05] tracking-[-0.045em] min-[480px]:text-[2.8rem] md:text-[4rem] xl:text-[4.5rem]">
            AI-Powered Job Search & Job Search Automation That Gets{" "}
            <span className="text-[#ff5a1f]">Interviews</span>
          </h1>
          <p className="mt-6 max-w-[720px] text-[15px] font-medium leading-[1.6] text-[#4a4a4a] md:text-[20px]">
            Flashfire is an AI-powered job search platform that automates your entire job search, from resume optimization to intelligent job applications, helping job seekers apply smarter and get interview calls faster.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
            <button type="button" onClick={handleGetStarted} className={primaryButtonClass}>
              Get Me Interview <span aria-hidden>→</span>
            </button>
            <a
              href="#feature"
              className="inline-flex items-center gap-2 text-[15px] font-semibold hover:text-[#ff5a1f]"
            >
              Explore features <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </header>

      <section id="feature" className="scroll-mt-24 px-5 py-12 md:py-20">
        <div className="mx-auto max-w-[800px] text-center">
          <h2 className={headingClass}>
            Why Choose Flashfire <span className="text-[#ff5a1f]">AI Powered</span> Job Search Tools?
          </h2>
          <p className={introClass}>
            Flashfire combines an AI-powered job search with intelligent job search automation to help you apply only to the most relevant roles and convert applications into real interview calls.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-[1100px] grid-cols-1 gap-5 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {featureItems.map((feature) => {
            const IconComponent = feature.icon
            return (
              <Link
                key={feature.title}
                href={getHref(feature.href)}
                className={`group flex flex-col p-7 transition duration-200 hover:-translate-y-1 hover:border-[#ffd2bd] hover:shadow-[0_18px_40px_rgba(255,90,31,0.10)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff5a1f] ${cardClass}`}
              >
                <span className={iconClass}>
                  <IconComponent className="text-xl" />
                </span>
                <h3 className="mt-5 text-[20px] font-bold leading-tight tracking-[-0.02em]">
                  {feature.title}
                </h3>
                <p className="mt-3 text-[15px] font-medium leading-[1.6] text-[#4a4a4a]">
                  {feature.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[14px] font-semibold text-[#ff5a1f]">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="px-5 py-12 md:py-20">
        <div className="mx-auto max-w-[800px] text-center">
          <h2 className={headingClass}>
            How Our AI Job Application <span className="text-[#ff5a1f]">Software Works</span>
          </h2>
          <p className={introClass}>
            From profile setup to interview calls - four simple steps to your dream job.
          </p>
        </div>

        <ol className="mx-auto mt-10 grid max-w-[900px] grid-cols-1 gap-5 md:mt-14 md:grid-cols-2">
          {steps.map((step) => (
            <li key={step.id} className={`p-7 md:p-8 ${cardClass}`}>
              <span className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#ff5a1f]">
                Step {String(step.id).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-[20px] font-bold leading-tight tracking-[-0.02em]">
                {step.subtitle}
              </h3>
              <p className="mt-3 text-[15px] font-medium leading-[1.6] text-[#4a4a4a]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="px-5 py-12 md:py-20">
        <div className="mx-auto flex max-w-[800px] flex-col items-center text-center">
          <span className={eyebrowClass}>Built For You</span>
          <h2 className={`mt-5 ${headingClass}`}>
            <span className="text-[#ff5a1f]">Who</span> Is This AI Job Application Software For?
          </h2>
          <p className={introClass}>
            Flashfire is designed for students and job seekers who want to apply at scale, save time, and finally get real interview calls instead of silence.
            This isn&apos;t another job board. It&apos;s an execution engine for people who want outcomes.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-[900px] grid-cols-1 gap-5 md:mt-14 md:grid-cols-2">
          {personaItems.map((item, index) => {
            const PersonaIcon = personaIcons[index]
            return (
              <div key={item.title} className={`flex items-start gap-4 p-6 md:p-7 ${cardClass}`}>
                <span className={iconClass}>
                  <PersonaIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-[18px] font-bold leading-tight tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] font-medium leading-[1.6] text-[#4a4a4a]">
                    {item.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <HomePageFAQClient title="Question? We Got You Answers." questions={faqData} />

      <section className="px-5 py-12 md:py-20">
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-5 lg:grid-cols-[1fr_1.4fr]">
          <div className={`relative flex flex-col items-center justify-center overflow-hidden p-8 text-center lg:items-start lg:text-left ${cardClass}`}>
            <FaWhatsapp
              aria-hidden
              className="pointer-events-none absolute -bottom-10 -right-10 text-[14rem] text-[#fff3ed]"
            />
            <h3 className="relative text-[1.75rem] font-bold tracking-[-0.03em]">Still Confused?</h3>
            <p className="relative mt-3 max-w-[300px] text-[15px] font-medium leading-[1.6] text-[#4a4a4a] md:text-[17px]">
              Feel free to post your queries over our WhatsApp Support.
            </p>
            <button type="button" onClick={handleWhatsAppClick} className={`relative mt-7 ${primaryButtonClass}`}>
              Connect on WhatsApp
            </button>
          </div>

          <div className="flex flex-col overflow-hidden rounded-[24px] bg-[#0b0b0b] text-center sm:flex-row sm:text-left">
            <div className="flex flex-1 flex-col justify-center p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#ff5a1f]">
                Helping 1000+ job seekers
              </p>
              <blockquote className="mt-4 text-[1.35rem] font-bold leading-[1.3] tracking-[-0.02em] text-white md:text-[1.7rem]">
                &quot;I&apos;ve seen brilliant people lose hope. Flashfire exists so they
                don&apos;t have to.&quot;
              </blockquote>
              <div className="mt-6 flex items-center justify-center gap-5 sm:justify-start">
                <div>
                  <p className="text-[15px] font-semibold text-white">Adit Jain</p>
                  <p className="text-[13px] text-[#9d9d9d]">Partner</p>
                </div>
                <div className="flex items-center gap-2">
                  <FlashfireLogo variant="white" width={24} height={24} />
                  <p className="font-semibold text-white">Flashfire</p>
                </div>
              </div>
            </div>
            <div className="relative h-[300px] w-full shrink-0 overflow-hidden sm:h-auto sm:min-h-[320px] sm:w-[38%]">
              <Image
                src="https://pub-4518f8276e4445ffb4ae9629e58c26af.r2.dev/adit-jain.png"
                alt="Adit Jain"
                fill
                sizes="(max-width: 640px) 100vw, 260px"
                className="object-contain object-bottom sm:object-cover sm:object-top"
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 pt-12 md:pb-24 md:pt-16">
        <div className={`mx-auto flex max-w-[1100px] flex-col items-center px-6 py-12 text-center md:py-20 ${cardClass}`}>
          <h2 className={`max-w-[700px] ${headingClass}`}>
            Ready to move from applying to <span className="text-[#ff5a1f]">interviewing?</span>
          </h2>
          <p className={introClass}>Flashfire bridges the gap with smart automation.</p>
          <button type="button" onClick={handleGetStarted} className={`mt-8 ${primaryButtonClass}`}>
            Get Started Today <span aria-hidden>→</span>
          </button>
        </div>
      </section>
    </div>
  )
}

export default memo(Features)
