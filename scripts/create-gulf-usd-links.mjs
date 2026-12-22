import Stripe from "stripe";

const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY;
const stripe = new Stripe(STRIPE_SECRET_KEY, { apiVersion: "2024-06-20" });

// KWD, BHD, OMR all use USD since Stripe IN doesn't support those currencies.
// Prices match the USD equivalent ($99/$199/$349/$599).
const plans = [
  { key: "KWD_PRIME",        amount: 9900,  label: "KWD PRIME 160 Apps (USD)",        name: "Flashfire PRIME Plan - Kuwait"        },
  { key: "KWD_IGNITE",       amount: 19900, label: "KWD IGNITE 250 Apps (USD)",       name: "Flashfire IGNITE Plan - Kuwait"       },
  { key: "KWD_PROFESSIONAL", amount: 34900, label: "KWD PROFESSIONAL 500 Apps (USD)", name: "Flashfire PROFESSIONAL Plan - Kuwait" },
  { key: "KWD_EXECUTIVE",    amount: 59900, label: "KWD EXECUTIVE 1200 Apps (USD)",   name: "Flashfire EXECUTIVE Plan - Kuwait"    },

  { key: "BHD_PRIME",        amount: 9900,  label: "BHD PRIME 160 Apps (USD)",        name: "Flashfire PRIME Plan - Bahrain"        },
  { key: "BHD_IGNITE",       amount: 19900, label: "BHD IGNITE 250 Apps (USD)",       name: "Flashfire IGNITE Plan - Bahrain"       },
  { key: "BHD_PROFESSIONAL", amount: 34900, label: "BHD PROFESSIONAL 500 Apps (USD)", name: "Flashfire PROFESSIONAL Plan - Bahrain" },
  { key: "BHD_EXECUTIVE",    amount: 59900, label: "BHD EXECUTIVE 1200 Apps (USD)",   name: "Flashfire EXECUTIVE Plan - Bahrain"    },

  { key: "OMR_PRIME",        amount: 9900,  label: "OMR PRIME 160 Apps (USD)",        name: "Flashfire PRIME Plan - Oman"        },
  { key: "OMR_IGNITE",       amount: 19900, label: "OMR IGNITE 250 Apps (USD)",       name: "Flashfire IGNITE Plan - Oman"       },
  { key: "OMR_PROFESSIONAL", amount: 34900, label: "OMR PROFESSIONAL 500 Apps (USD)", name: "Flashfire PROFESSIONAL Plan - Oman" },
  { key: "OMR_EXECUTIVE",    amount: 59900, label: "OMR EXECUTIVE 1200 Apps (USD)",   name: "Flashfire EXECUTIVE Plan - Oman"    },
];

const results = {};

for (const item of plans) {
  try {
    const paymentLink = await stripe.paymentLinks.create({
      line_items: [{
        price_data: {
          currency: "usd",
          unit_amount: item.amount,
          product_data: { name: item.name, description: item.label },
        },
        quantity: 1,
      }],
      after_completion: { type: "redirect", redirect: { url: "https://www.flashfirejobs.com/thank-you" } },
      metadata: { plan: item.key },
    });
    results[item.key] = paymentLink.url;
    console.log(`✓ ${item.key}: ${paymentLink.url}`);
  } catch (err) {
    console.error(`✗ ${item.key}: ${err.message}`);
  }
}

console.log("\n=== RESULTS ===\n");
console.log(JSON.stringify(results, null, 2));
