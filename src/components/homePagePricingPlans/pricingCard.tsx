"use client";

import { useMemo } from "react";
import { Check } from "lucide-react";
import { trackButtonClick } from "@/src/utils/PostHogTracking";
import { GTagUTM } from "@/src/utils/GTagUTM";

interface PricingPlan {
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

interface PricingFeature {
  title: string;
  description: string;
}

interface PricingCardProps {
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
  allPlans?: PricingPlan[];
  onUpgradeClick?: (planTitle: string) => void;
  isUpgradeOptionsVisible?: boolean;
  onBoosterClick?: (planTitle: string) => void;
  isBoosterOptionsVisible?: boolean;
  onOptionsClick?: (planTitle: string) => void;
  isOptionsVisible?: boolean;
  visualHighlight?: boolean;
}

export default function PricingCard({
  title,
  tag,
  subTitle,
  description,
  price,
  oldPrice,
  features,
  inheritsFrom,
  addOn,
  highlight,
  paymentLink,
  allPlans = [],
  onUpgradeClick,
  onBoosterClick,
  onOptionsClick,
  visualHighlight,
}: PricingCardProps) {
  // Check if this plan has upgrade options
  const hasUpgradeOptions = useMemo(() => {
    if (!allPlans || allPlans.length === 0) return false;

    const planHierarchy = ["PRIME", "IGNITE", "PROFESSIONAL", "EXECUTIVE"];
    const currentPlanIndex = planHierarchy.indexOf(title);

    if (currentPlanIndex === -1 || currentPlanIndex === planHierarchy.length - 1) {
      return false;
    }

    // Check if there are any plans higher in hierarchy (excluding IGNITE from PRIME)
    return allPlans.some(plan => {
      const planIndex = planHierarchy.indexOf(plan.title);
      if (title === "PRIME" && plan.title === "IGNITE") {
        return false;
      }
      return planIndex > currentPlanIndex;
    });
  }, [title, allPlans]);

  // Parse base price from string (handles "$199", "CA$279", "US$199" or "£149")
  const basePrice = useMemo(() => {
    const priceMatch = price.match(/[\d.]+/);
    return priceMatch ? parseFloat(priceMatch[0]) : 0;
  }, [price]);

  // Parse old price
  const oldBasePrice = useMemo(() => {
    if (!oldPrice) return 0;
    const match = oldPrice.match(/[\d.]+/);
    return match ? parseFloat(match[0]) : 0;
  }, [oldPrice]);

  // Calculate discount percentage
  const discountPercent = useMemo(() => {
    if (!oldBasePrice || !basePrice) return 0;
    const discount = ((oldBasePrice - basePrice) / oldBasePrice) * 100;
    return Math.round(discount);
  }, [oldBasePrice, basePrice]);

  // Get currency symbol. Check the multi-character prefixes first so "CA$" and
  // "US$" are not matched as a plain "$".
  const currencySymbol = useMemo(() => {
    if (price.includes("CA$")) return "CA$";
    if (price.includes("US$")) return "US$";
    if (price.includes("AUD$")) return "AUD$";
    if (price.includes("£")) return "£";
    if (price.includes("€")) return "€";
    if (price.includes("$")) return "$";
    return "$";
  }, [price]);

  // Calculate displayed price: show base price
  const displayedPrice = useMemo(() => {
    return basePrice;
  }, [basePrice]);

  // Format price with currency
  const formattedPrice = useMemo(() => {
    return `${currencySymbol}${displayedPrice.toFixed(0)}`;
  }, [displayedPrice, currencySymbol]);

  // Get payment URL: use original paymentLink
  const currentPaymentLink = useMemo(() => {
    return paymentLink;
  }, [paymentLink]);

  const isDarkCard = visualHighlight ?? highlight;
  const cardTextClass = isDarkCard ? "text-white" : "text-[#17110f]";
  const mutedTextClass = isDarkCard ? "text-white/60" : "text-[#6f625c]";
  const topBgClass = isDarkCard ? "bg-[#1d1714]" : "bg-[#fff3eb]";
  const bodyBgClass = isDarkCard ? "bg-[#15100e]" : "bg-white";
  const notchClass = "absolute -top-[9px] h-[18px] w-[18px] rounded-full bg-[#fff7f2]";
  const checkClass = `mt-[1px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full ${isDarkCard ? "bg-white/10 text-[#ff8a5c]" : "bg-[#ffeee4] text-[#d14310]"}`;

  return (
    <div className="group flex h-full w-full flex-col">
      <div
        className={`relative flex flex-1 flex-col rounded-[18px] border text-left transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_20px_48px_rgba(35,25,20,0.12)] ${isDarkCard ? "border-[#15100e] shadow-[0_18px_40px_rgba(35,25,20,0.2)]" : "border-[#f3e4da]"} ${bodyBgClass}`}
      >
        {/* Ticket stub: plan name and price */}
        <div className={`rounded-t-[17px] px-5 pb-5 pt-5 ${topBgClass}`}>
          <div className="flex min-h-[24px] items-center justify-between gap-2">
            <span className={`text-[11px] font-bold uppercase tracking-[0.14em] ${isDarkCard ? "text-[#ff9a73]" : "text-[#9a4a2c]"}`}>
              {title}
            </span>
            {tag && (
              <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-wide text-white ${tag === "MOST POPULAR" ? "bg-[#d14310]" : "bg-[#17110f]"}`}>
                {tag}
              </span>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-baseline gap-x-2">
            <h3 className={`text-[2.35rem] font-extrabold leading-none tracking-[-0.03em] ${cardTextClass}`}>
              {formattedPrice}
            </h3>
            {oldPrice && (
              <span className={`text-sm line-through ${isDarkCard ? "text-white/40" : "text-[#a2958f]"}`}>
                {oldPrice}
              </span>
            )}
          </div>

          <p className={`mt-2 text-[0.8rem] font-medium ${mutedTextClass}`}>
            {subTitle}
            {oldPrice && discountPercent > 0 ? ` · Save ${discountPercent}%` : ""}
          </p>
        </div>

        {/* Perforation */}
        <div className="relative" aria-hidden="true">
          <div className={`border-t border-dashed ${isDarkCard ? "border-white/20" : "border-[#ecd9ce]"}`} />
          <span className={`${notchClass} -left-[10px]`} />
          <span className={`${notchClass} -right-[10px]`} />
        </div>

        <div className="flex flex-1 flex-col px-5 pb-5 pt-5">
          <ul className="mb-5 list-none space-y-3.5 p-0">
            {inheritsFrom && (
              <li className="flex items-start gap-2.5">
                <span className={checkClass}>
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span className={`min-w-0 text-[0.85rem] font-bold leading-snug ${cardTextClass}`}>
                  Everything in {inheritsFrom.charAt(0) + inheritsFrom.slice(1).toLowerCase()} +
                </span>
              </li>
            )}
            {features.map((feature, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className={checkClass}>
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span className="min-w-0">
                  <strong className={`block text-[0.85rem] font-semibold leading-snug ${cardTextClass}`}>
                    {feature.title}
                  </strong>
                  <span className={`mt-0.5 block text-[0.75rem] leading-snug ${mutedTextClass}`}>
                    {feature.description}
                  </span>
                </span>
              </li>
            ))}
          </ul>

        <div className="mt-auto">

          {/* <p className="text-[0.85rem] text-[#555] mb-5">
        Total {subTitle.toLowerCase()} included
      </p> */}

          <button
            className={`w-full cursor-pointer rounded-full px-4 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d14310] focus-visible:ring-offset-2 ${isDarkCard ? "bg-[#d14310] hover:bg-[#b93a0d]" : "bg-[#17110f] hover:bg-[#d14310]"}`}
            onClick={() => {
              const utmSource = typeof window !== "undefined"
                ? localStorage.getItem("utm_source") || "WEBSITE"
                : "WEBSITE";
              const utmMedium = typeof window !== "undefined"
                ? localStorage.getItem("utm_medium") || "Pricing_Section"
                : "Pricing_Section";

              const finalPlanName = title;
              const finalPrice = formattedPrice;
              const finalSubtitle = subTitle;

              if (typeof window !== "undefined") {
                GTagUTM({
                  eventName: "pricing_cta_click",
                  label: `Pricing_${finalPlanName}_Button`,
                  utmParams: {
                    utm_source: utmSource,
                    utm_medium: utmMedium,
                    utm_campaign: localStorage.getItem("utm_campaign") || "Website",
                  },
                });
              }

              // PostHog tracking
              trackButtonClick(`Start Now - ${finalPlanName}`, "pricing_cta", "cta", {
                button_location: "pricing_plan",
                plan_name: finalPlanName,
                original_plan: title,
                plan_price: finalPrice,
                plan_subtitle: finalSubtitle,
                selected_booster: null,
                total_price: finalPrice
              });

              if (currentPaymentLink && typeof window !== "undefined") {
                // Don't pass "noopener"/"noreferrer" in the features string here —
                // both force window.open() to return null even when the tab opens
                // fine, which made the "blocked" fallback below fire on every
                // click and open a second tab with the same link. Detect a real
                // block via the null return, then strip window.opener manually
                // to get the same reverse-tabnabbing protection.
                const checkoutWindow = window.open(currentPaymentLink, "_blank");

                if (checkoutWindow) {
                  checkoutWindow.opener = null;
                } else {
                  window.location.href = currentPaymentLink;
                }
              }
            }}
          >
            Start Now
          </button>
          </div>
        </div>
      </div>
    </div>
  );
}
