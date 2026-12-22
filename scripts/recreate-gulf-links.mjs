import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2024-06-20" });

// Gulf plans — AED/SAR/QAR in native currency, KWD/BHD/OMR in USD equivalent
const plans = [
  // AED
  { key: "AED_PRIME",        currency: "aed", amount: 36900,  name: "Flashfire PRIME Plan",        desc: "160 Applications" },
  { key: "AED_IGNITE",       currency: "aed", amount: 73900,  name: "Flashfire IGNITE Plan",       desc: "250 Applications" },
  { key: "AED_PROFESSIONAL", currency: "aed", amount: 129900, name: "Flashfire PROFESSIONAL Plan", desc: "500 Applications" },
  { key: "AED_EXECUTIVE",    currency: "aed", amount: 219900, name: "Flashfire EXECUTIVE Plan",    desc: "1200 Applications" },
  // SAR
  { key: "SAR_PRIME",        currency: "sar", amount: 37900,  name: "Flashfire PRIME Plan",        desc: "160 Applications" },
  { key: "SAR_IGNITE",       currency: "sar", amount: 74900,  name: "Flashfire IGNITE Plan",       desc: "250 Applications" },
  { key: "SAR_PROFESSIONAL", currency: "sar", amount: 131900, name: "Flashfire PROFESSIONAL Plan", desc: "500 Applications" },
  { key: "SAR_EXECUTIVE",    currency: "sar", amount: 224900, name: "Flashfire EXECUTIVE Plan",    desc: "1200 Applications" },
  // QAR
  { key: "QAR_PRIME",        currency: "qar", amount: 36900,  name: "Flashfire PRIME Plan",        desc: "160 Applications" },
  { key: "QAR_IGNITE",       currency: "qar", amount: 72900,  name: "Flashfire IGNITE Plan",       desc: "250 Applications" },
  { key: "QAR_PROFESSIONAL", currency: "qar", amount: 127900, name: "Flashfire PROFESSIONAL Plan", desc: "500 Applications" },
  { key: "QAR_EXECUTIVE",    currency: "qar", amount: 218900, name: "Flashfire EXECUTIVE Plan",    desc: "1200 Applications" },
  // KWD → USD
  { key: "KWD_PRIME",        currency: "usd", amount: 9900,   name: "Flashfire PRIME Plan",        desc: "160 Applications - Kuwait" },
  { key: "KWD_IGNITE",       currency: "usd", amount: 19900,  name: "Flashfire IGNITE Plan",       desc: "250 Applications - Kuwait" },
  { key: "KWD_PROFESSIONAL", currency: "usd", amount: 34900,  name: "Flashfire PROFESSIONAL Plan", desc: "500 Applications - Kuwait" },
  { key: "KWD_EXECUTIVE",    currency: "usd", amount: 59900,  name: "Flashfire EXECUTIVE Plan",    desc: "1200 Applications - Kuwait" },
  // BHD → USD
  { key: "BHD_PRIME",        currency: "usd", amount: 9900,   name: "Flashfire PRIME Plan",        desc: "160 Applications - Bahrain" },
  { key: "BHD_IGNITE",       currency: "usd", amount: 19900,  name: "Flashfire IGNITE Plan",       desc: "250 Applications - Bahrain" },
  { key: "BHD_PROFESSIONAL", currency: "usd", amount: 34900,  name: "Flashfire PROFESSIONAL Plan", desc: "500 Applications - Bahrain" },
  { key: "BHD_EXECUTIVE",    currency: "usd", amount: 59900,  name: "Flashfire EXECUTIVE Plan",    desc: "1200 Applications - Bahrain" },
  // OMR → USD
  { key: "OMR_PRIME",        currency: "usd", amount: 9900,   name: "Flashfire PRIME Plan",        desc: "160 Applications - Oman" },
  { key: "OMR_IGNITE",       currency: "usd", amount: 19900,  name: "Flashfire IGNITE Plan",       desc: "250 Applications - Oman" },
  { key: "OMR_PROFESSIONAL", currency: "usd", amount: 34900,  name: "Flashfire PROFESSIONAL Plan", desc: "500 Applications - Oman" },
  { key: "OMR_EXECUTIVE",    currency: "usd", amount: 59900,  name: "Flashfire EXECUTIVE Plan",    desc: "1200 Applications - Oman" },
];

const results = {};

for (const item of plans) {
  try {
    // Step 1: create a Product
    const product = await stripe.products.create({
      name: item.name,
      description: item.desc,
    });

    // Step 2: create a Price fixed to one currency — no currency_options, no multi-currency
    const price = await stripe.prices.create({
      product: product.id,
      unit_amount: item.amount,
      currency: item.currency,
    });

    // Step 3: create Payment Link from that price
    const link = await stripe.paymentLinks.create({
      line_items: [{ price: price.id, quantity: 1 }],
      after_completion: {
        type: "redirect",
        redirect: { url: "https://www.flashfirejobs.com/thank-you" },
      },
    });

    results[item.key] = link.url;
    console.log(`✓ ${item.key}: ${link.url}`);
  } catch (err) {
    console.error(`✗ ${item.key}: ${err.message}`);
  }
}

console.log("\n=== RESULTS ===\n");
console.log(JSON.stringify(results, null, 2));
