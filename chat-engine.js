const FACTS = {
  starter: "Starter Website is $299 one-time. It includes a custom mobile-first website, click-to-call buttons, a quote request form, Google Business profile optimization, and 48-hour delivery.",
  setup: "Full Setup + Business Email is an optional +$100 one-time add-on, so Starter + Full Setup is $399. It connects their custom domain, links their Google Business profile, and sets up a branded business email like info@theirbusiness.com.",
  ai: "The 24/7 AI Assistant is +$99/mo, usually added to the $299 website setup. Starter + AI is $299 + $99/mo, and All-In (Website + Full Setup + Domain & Email + 24/7 AI Assistant) is $399 + $99/mo. It replies to quote requests, manages customer emails, books estimates, and handles ongoing website updates.",
  delivery: "LocalForge launches a finished site in 48 hours after the order and setup details are in.",
  payment: "Cash App, Bitcoin, Solana, and USDC on Solana are ready at checkout. The Cash App handle and wallet addresses are shown on /order. Card, Apple Pay, Google Pay, Klarna, Afterpay, Venmo, Zelle, and PayPal are available on request. You can pay the one-time website cost in full, split it into 3 monthly payments, or split it into 12 weekly payments over 3 months. On a $299 site that is about $100/mo or about $25/wk; with the $100 setup ($399) it is $133/mo or about $33/wk. The $99/mo AI assistant stays a separate ongoing monthly add-on.",
  preview: "Anyone can preview a site at /demo by entering a business name, type of business, and city. Phone is optional. Devon can also text a direct preview link.",
  order: "Order Now opens /order. Choose the $299 website, optionally add the $100 full setup ($399 together), and optionally add the $99/mo AI assistant. Then complete onboarding details.",
};

const QUICK_REPLIES = [
  "See pricing",
  "Preview my site",
  "How does the AI assistant work?",
  "Payment methods",
];

function normalize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9$+/.\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function includesAny(text, words) {
  return words.some((word) => text.includes(word));
}

function localAnswer(message) {
  const text = normalize(message);
  if (!text) {
    return {
      reply: "Ask me about LocalForge pricing, a site preview, the AI assistant, delivery, or payment. I can also point you to Order Now.",
      chips: QUICK_REPLIES,
      intent: "empty",
    };
  }

  const offTopicHints = [
    "weather",
    "recipe",
    "poem",
    "joke",
    "sports",
    "movie",
    "bitcoin price",
    "stock tip",
    "write code",
    "homework",
    "who won",
    "translate",
  ];
  const onTopicHints = [
    "localforge",
    "website",
    "site",
    "price",
    "pricing",
    "package",
    "starter",
    "299",
    "399",
    "100",
    "99",
    "email",
    "domain",
    "google",
    "assistant",
    "ai",
    "quote",
    "payment",
    "pay",
    "venmo",
    "zelle",
    "paypal",
    "bitcoin",
    "solana",
    "crypto",
    "stripe",
    "klarna",
    "afterpay",
    "apple pay",
    "order",
    "preview",
    "demo",
    "48",
    "delivery",
    "launch",
    "onboarding",
    "devon",
  ];

  if (includesAny(text, offTopicHints) && !includesAny(text, onTopicHints)) {
    return {
      reply: "I can only help with LocalForge Web & AI and websites for local service businesses. I can explain pricing, the 48-hour launch, the AI assistant, payment options, or how to preview and order a site.",
      chips: QUICK_REPLIES,
      intent: "offtopic",
    };
  }

  if (includesAny(text, ["cash"]) && !includesAny(text, ["cash app", "cashapp"])) {
    return { reply: "LocalForge only takes online payment. " + FACTS.payment + " You can start at /order.", chips: ["See pricing", "Order now", "Preview my site"], intent: "payment" };
  }
  if (includesAny(text, ["payment", "pay", "stripe", "klarna", "afterpay", "apple pay", "google pay", "cash app", "card", "payment plan", "3 month", "3-month", "weekly", "installment", "venmo", "zelle", "paypal", "bitcoin", "btc", "solana", "usdc", "crypto"])) {
    return { reply: FACTS.payment + " You can start at /order.", chips: ["See pricing", "Order now", "Preview my site"], intent: "payment" };
  }
  if (includesAny(text, ["ai assistant", "how does the ai", "$99", "99/mo", "quote request", "customer email", "books estimate", "ongoing update", "24/7", "24-7"])) {
    return {
      reply: FACTS.ai + " It is built for local businesses, so after-hours quote requests still get a reply while the owner is on a job.",
      chips: ["See pricing", "Payment methods", "Order now"],
      intent: "ai",
    };
  }
  if (includesAny(text, ["$100", "+$100", "399", "full setup", "business email", "custom domain", "domain", "info@"])) {
    return { reply: FACTS.setup + " You can add it on the order page with either website package.", chips: ["See pricing", "Order now"], intent: "setup" };
  }
  if (includesAny(text, ["pricing", "price", "package", "starter", "299", "how much", "cost", "see pricing"])) {
    return {
      reply: `${FACTS.starter} ${FACTS.setup} ${FACTS.ai}`,
      chips: ["How does the AI assistant work?", "Payment methods", "Order now"],
      intent: "pricing",
    };
  }
  if (includesAny(text, ["48", "delivery", "turnaround", "how long", "how fast", "launch"])) {
    return { reply: FACTS.delivery + " You can preview a site first, then order when it looks right.", chips: ["Preview my site", "Order now"], intent: "delivery" };
  }
  if (includesAny(text, ["preview", "demo", "see my site", "preview my site"])) {
    return { reply: FACTS.preview + " Open /demo to build one now.", chips: ["See pricing", "Order now"], intent: "preview" };
  }
  if (includesAny(text, ["order", "buy", "checkout", "get started", "sign up", "onboarding"])) {
    return { reply: FACTS.order, chips: ["See pricing", "Payment methods", "Preview my site"], intent: "order" };
  }
  if (includesAny(text, ["hello", "hi", "hey", "help"])) {
    return {
      reply: "Hi, I’m the LocalForge assistant. I can explain the $299 website, the $100 full setup add-on ($399 together), the $99/mo AI assistant, 48-hour delivery, payment options, and how to preview or order.",
      chips: QUICK_REPLIES,
      intent: "greeting",
    };
  }

  if (!includesAny(text, onTopicHints)) {
    return {
      reply: "I can only help with LocalForge Web & AI and websites for local service businesses. Ask about pricing, the AI assistant, payment methods, a site preview, or how to order.",
      chips: QUICK_REPLIES,
      intent: "offtopic",
    };
  }

  return {
    reply: "LocalForge builds custom websites and AI assistants for local service businesses. Starter is $299, full setup and business email is +$100 ($399 together), and the AI assistant is +$99/mo. Sites launch in 48 hours. You can preview a site at /demo or order at /order.",
    chips: QUICK_REPLIES,
    intent: "general",
  };
}

function aiConfig() {
  const apiKey = (process.env.OPENAI_API_KEY || process.env.AI_API_KEY || "").trim();
  const baseUrl = (process.env.OPENAI_BASE_URL || process.env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
  const model = (process.env.OPENAI_MODEL || process.env.AI_MODEL || "gpt-4o-mini").trim();
  return { apiKey, baseUrl, model };
}

async function remoteAnswer(message, history) {
  const { apiKey, baseUrl, model } = aiConfig();
  if (!apiKey) return null;

  const messages = [
    {
      role: "system",
      content:
        "You are the LocalForge Web & AI assistant for Devon Johnson. Only answer questions about LocalForge packages and local business websites. Packages: Starter Website $299 one-time; optional Full Setup + Business Email +$100 one-time (custom domain, Google Business profile, branded email like info@theirbusiness.com), so Starter + Full Setup is $399; optional 24/7 AI Assistant +$99/mo (replies to quote requests, manages customer emails, books estimates, ongoing website updates). Starter + AI is $299 + $99/mo. All-In (Website + Full Setup + Domain & Email + 24/7 AI Assistant) is $399 + $99/mo. Delivery is 48 hours. Payments are online only. Cash App, Bitcoin, Solana, and USDC on Solana are ready at checkout, and the handle and wallet addresses are on /order. Card, Apple Pay, Google Pay, Klarna, Afterpay, Venmo, Zelle, and PayPal are available on request. Do not offer in-person cash. Payment plans for the one-time website/setup cost: pay in full, 3 monthly payments, or 12 weekly payments over 3 months. The $99/mo AI assistant is a separate ongoing add-on. Preview is /demo. Order is /order. If a question is off-topic, politely decline and steer back to LocalForge. Keep answers short and practical.",
    },
    ...history.slice(-6),
    { role: "user", content: message },
  ];

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ model, messages, temperature: 0.3, max_tokens: 280 }),
  });
  if (!response.ok) {
    throw new Error(`AI provider returned ${response.status}`);
  }
  const payload = await response.json();
  const reply = payload?.choices?.[0]?.message?.content?.trim();
  if (!reply) throw new Error("AI provider returned an empty reply");
  return { reply, chips: QUICK_REPLIES, intent: "remote" };
}

export async function answerChat(message, history = []) {
  try {
    const remote = await remoteAnswer(message, history);
    if (remote) return remote;
  } catch (error) {
    console.error("Remote chat failed, using local engine:", error.message);
  }
  return localAnswer(message);
}

export { QUICK_REPLIES, localAnswer };
