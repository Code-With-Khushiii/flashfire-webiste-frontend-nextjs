"use client";

import { useMemo } from "react";
import { FaBolt } from "react-icons/fa";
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
  const cardTextClass = isDarkCard ? "text-white" : "text-[#262626]";
  const mutedTextClass = isDarkCard ? "text-white/78" : "text-[#262626]/70";

  return (
    <div className="group flex h-full w-full flex-col">
      <div
        className={`relative flex flex-1 flex-col rounded-[20px] border p-5 sm:p-6 text-left shadow-[0_12px_35px_rgba(35,25,20,0.08)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_20px_48px_rgba(35,25,20,0.14)] ${isDarkCard ? "border-[#262626] bg-[#171717]" : "border-[#e9e4e1] bg-white"}`}
      >
        <div className="mb-5 flex min-h-9 items-center pr-2">
          <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] ${isDarkCard ? "bg-white/10 text-white" : "bg-[#fff1e9] text-[#e34808]"}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff4c00]" />
            {title}
          </span>
        </div>
        {tag && (
          <div className={`absolute right-5 top-5 rounded-full px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-wide text-white sm:text-[0.65rem] ${tag === "MOST POPULAR" ? "bg-[#ff4c00]" : "bg-[#262626]"}`}>
            {tag}
          </div>
        )}

        <div className="mb-4 pt-1">
          {/* Old price + Discount tag */}
          {oldPrice && (
            <div className="mb-1 flex items-center gap-2">
              <span className={`text-sm line-through ${isDarkCard ? "text-white/45" : "text-gray-400"}`}>
                {oldPrice}
              </span>

              {discountPercent > 0 && (
                <span className="bg-orange-100 text-[#ff4c00] text-[11px] font-semibold px-2 py-[2px] rounded-full">
                  Save {discountPercent}%
                </span>
              )}
            </div>
          )}

          {/* Main price */}
          <div className="flex flex-wrap items-end gap-x-1.5 gap-y-1">
            <h3 className={`text-3xl sm:text-[2.35rem] font-extrabold leading-none tracking-[-0.02em] ${cardTextClass}`}>
              {formattedPrice}
            </h3>
          </div>
        </div>

        <hr className={`mb-5 border-t ${isDarkCard ? "border-white/20" : "border-[#eee8e5]"}`} />

        <ul className="list-none p-0 mb-4 sm:mb-5">
          <li className={`flex items-start gap-3 mb-5 ${cardTextClass}`}>
            <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center">
              <FaBolt className="text-[#ff4c00] text-[16px]" />
            </span>
            <span className="min-w-0">
              <strong className="block text-[0.95rem] font-extrabold leading-tight text-[#ff4c00]">
                {subTitle}
              </strong>
            </span>
          </li>
          {inheritsFrom && (
            <li className={`flex items-start gap-3 mb-5 ${cardTextClass}`}>
              <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center">
                <FaBolt className="text-[#ff4c00] text-[16px]" />
              </span>
              <span className="min-w-0">
                <strong className={`block text-[0.95rem] font-extrabold leading-tight ${isDarkCard ? "text-white/60" : "text-[#262626]/50"}`}>
                  Everything in {inheritsFrom.charAt(0) + inheritsFrom.slice(1).toLowerCase()} +
                </strong>
              </span>
            </li>
          )}
          {features.map((feature, i) => (
            <li
              key={i}
              className={`flex items-start gap-3 mb-5 last:mb-0 ${cardTextClass}`}
            >
              <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center">
                <FaBolt className="text-[#ff4c00] text-[16px]" />
              </span>
              <span className="min-w-0">
                <strong className={`block text-[0.95rem] font-extrabold leading-tight ${cardTextClass}`}>
                  {feature.title}
                </strong>
                <span className={`mt-1 block text-[0.8rem] leading-snug ${mutedTextClass}`}>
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
            className="border border-[#ff4c00] bg-[#ff4c00] py-3 sm:py-[0.9rem] px-3 sm:px-4 font-bold text-sm sm:text-[0.95rem] rounded-lg w-full cursor-pointer text-white shadow-[0_6px_14px_rgba(255,76,0,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e94300] hover:shadow-[0_9px_20px_rgba(255,76,0,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4c00] focus-visible:ring-offset-2"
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
  );
}
