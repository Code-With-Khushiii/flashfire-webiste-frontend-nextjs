import Stripe from "stripe";

const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY;

const stripe = new Stripe(STRIPE_SECRET_KEY, { apiVersion: "2024-06-20" });

// All Gulf plans with prices in smallest currency unit
// KWD/BHD/OMR use 3 decimal places (multiply by 1000), rest use 2 (multiply by 100)
const plans = [
  // AED — UAE Dirham (2 decimals)
  { currency: "aed", plan: "PRIME",        amount: 36900,  label: "AED PRIME 160 Apps",        nickname: "Gulf AED Prime"        },
  { currency: "aed", plan: "IGNITE",       amount: 73900,  label: "AED IGNITE 250 Apps",       nickname: "Gulf AED Ignite"       },
  { currency: "aed", plan: "PROFESSIONAL", amount: 129900, label: "AED PROFESSIONAL 500 Apps", nickname: "Gulf AED Professional" },
  { currency: "aed", plan: "EXECUTIVE",    amount: 219900, label: "AED EXECUTIVE 1200 Apps",   nickname: "Gulf AED Executive"    },

  // SAR — Saudi Riyal (2 decimals)
  { currency: "sar", plan: "PRIME",        amount: 37900,  label: "SAR PRIME 160 Apps",        nickname: "Gulf SAR Prime"        },
  { currency: "sar", plan: "IGNITE",       amount: 74900,  label: "SAR IGNITE 250 Apps",       nickname: "Gulf SAR Ignite"       },
  { currency: "sar", plan: "PROFESSIONAL", amount: 131900, label: "SAR PROFESSIONAL 500 Apps", nickname: "Gulf SAR Professional" },
  { currency: "sar", plan: "EXECUTIVE",    amount: 224900, label: "SAR EXECUTIVE 1200 Apps",   nickname: "Gulf SAR Executive"    },

  // QAR — Qatari Riyal (2 decimals)
  { currency: "qar", plan: "PRIME",        amount: 36900,  label: "QAR PRIME 160 Apps",        nickname: "Gulf QAR Prime"        },
  { currency: "qar", plan: "IGNITE",       amount: 72900,  label: "QAR IGNITE 250 Apps",       nickname: "Gulf QAR Ignite"       },
  { currency: "qar", plan: "PROFESSIONAL", amount: 127900, label: "QAR PROFESSIONAL 500 Apps", nickname: "Gulf QAR Professional" },
  { currency: "qar", plan: "EXECUTIVE",    amount: 218900, label: "QAR EXECUTIVE 1200 Apps",   nickname: "Gulf QAR Executive"    },

  // KWD — Kuwaiti Dinar (3 decimals → multiply by 1000)
  { currency: "kwd", plan: "PRIME",        amount: 31000,  label: "KWD PRIME 160 Apps",        nickname: "Gulf KWD Prime"        },
  { currency: "kwd", plan: "IGNITE",       amount: 62000,  label: "KWD IGNITE 250 Apps",       nickname: "Gulf KWD Ignite"       },
  { currency: "kwd", plan: "PROFESSIONAL", amount: 109000, label: "KWD PROFESSIONAL 500 Apps", nickname: "Gulf KWD Professional" },
  { currency: "kwd", plan: "EXECUTIVE",    amount: 187000, label: "KWD EXECUTIVE 1200 Apps",   nickname: "Gulf KWD Executive"    },

  // BHD — Bahraini Dinar (3 decimals → multiply by 1000)
  { currency: "bhd", plan: "PRIME",        amount: 38000,  label: "BHD PRIME 160 Apps",        nickname: "Gulf BHD Prime"        },
  { currency: "bhd", plan: "IGNITE",       amount: 75000,  label: "BHD IGNITE 250 Apps",       nickname: "Gulf BHD Ignite"       },
  { currency: "bhd", plan: "PROFESSIONAL", amount: 132000, label: "BHD PROFESSIONAL 500 Apps", nickname: "Gulf BHD Professional" },
  { currency: "bhd", plan: "EXECUTIVE",    amount: 227000, label: "BHD EXECUTIVE 1200 Apps",   nickname: "Gulf BHD Executive"    },

  // OMR — Omani Rial (3 decimals → multiply by 1000)
  { currency: "omr", plan: "PRIME",        amount: 38000,  label: "OMR PRIME 160 Apps",        nickname: "Gulf OMR Prime"        },
  { currency: "omr", plan: "IGNITE",       amount: 77000,  label: "OMR IGNITE 250 Apps",       nickname: "Gulf OMR Ignite"       },
  { currency: "omr", plan: "PROFESSIONAL", amount: 135000, label: "OMR PROFESSIONAL 500 Apps", nickname: "Gulf OMR Professional" },
  { currency: "omr", plan: "EXECUTIVE",    amount: 231000, label: "OMR EXECUTIVE 1200 Apps",   nickname: "Gulf OMR Executive"    },
];

const results = {};

for (const item of plans) {
  try {
    const paymentLink = await stripe.paymentLinks.create({
      line_items: [
        {
          price_data: {
            currency: item.currency,
            unit_amount: item.amount,
            product_data: {
              name: `Flashfire ${item.plan} Plan`,
              description: item.label,
            },
          },
          quantity: 1,
        },
      ],
      after_completion: { type: "redirect", redirect: { url: "https://www.flashfirejobs.com/thank-you" } },
      metadata: { plan: item.plan, currency: item.currency.toUpperCase() },
    });

    const key = `${item.currency.toUpperCase()}_${item.plan}`;
    results[key] = paymentLink.url;
    console.log(`✓ ${key}: ${paymentLink.url}`);
  } catch (err) {
    console.error(`✗ ${item.currency.toUpperCase()}_${item.plan}: ${err.message}`);
  }
}

console.log("\n=== RESULTS (paste into pricingData.ts) ===\n");
console.log(JSON.stringify(results, null, 2));
