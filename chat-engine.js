const FACTS = {
  starter: "Starter Website is $49.99 one-time. It includes a custom mobile-ready website for your business, click-to-call, services, reviews, an instant quote/booking form, and delivery live in 48 hours.",
  setup: "Pro Website + Domain & Email is $99.99 one-time. It includes everything in Starter plus custom .com domain setup, professional business email, and a Google Business link.",
  ai: "Full Setup + 24/7 AI Assistant is $149.99 one-time. It includes everything in Pro plus a 24/7 AI chat assistant installed on the site. The first month of AI is included; after that the assistant is optional at $99/mo. It replies to quote requests, manages customer emails, books estimates, and handles ongoing website updates.",
  delivery: "LocalForge launches a finished site in 48 hours after the order and setup details are in.",
  payment: "Cash App, Bitcoin, Solana, and USDC on Solana are ready at checkout. The Cash App handle and wallet addresses are shown on /order. Card, Apple Pay, Google Pay, Klarna, Afterpay, Venmo, Zelle, and PayPal are available on request. You can pay the one-time package cost in full, split it into 3 monthly payments, or split it into 12 weekly payments over 3 months. On the $49.99 Starter site that is about $16.66/mo or about $4.16/wk; on the $99.99 Pro package it is $33.33/mo or about $8.33/wk; on the $149.99 Full Setup + 24/7 AI Assistant package it is about $50/mo or about $12.50/wk. After the included first month, the AI assistant is optional at $99/mo.",
  preview: "Anyone can preview a site at /demo by entering a business name, type of business, and city. Phone is optional. Devon can also text a direct preview link.",
  order: "Order Now opens /order. Choose Starter Website at $49.99, Pro Website + Domain & Email at $99.99, or Full Setup + 24/7 AI Assistant at $149.99. The AI package includes the first month of AI; after that it is optional at $99/mo. Then complete onboarding details.",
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
    "pro",
    "49.99",
    "99.99",
    "149.99",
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
  if (includesAny(text, ["ai assistant", "how does the ai", "$99", "99/mo", "quote request", "customer email", "books estimate", "ongoing update", "24/7", "24-7", "149.99"])) {
    return {
      reply: FACTS.ai + " It is built for local businesses, so after-hours quote requests still get a reply while the owner is on a job.",
      chips: ["See pricing", "Payment methods", "Order now"],
      intent: "ai",
    };
  }
  if (includesAny(text, ["99.99", "pro website", "full setup", "business email", "custom domain", "domain", "info@"])) {
    return { reply: FACTS.setup + " Choose Pro on the order page, or Full Setup if you also want the 24/7 AI assistant.", chips: ["See pricing", "Order now"], intent: "setup" };
  }
  if (includesAny(text, ["pricing", "price", "package", "starter", "49.99", "how much", "cost", "see pricing"])) {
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
      reply: "Hi, I’m the LocalForge assistant. I can explain the $49.99 Starter Website, the $99.99 Pro Website + Domain & Email package, the $149.99 Full Setup + 24/7 AI Assistant package, optional $99/mo AI after the first month, 48-hour delivery, payment options, and how to preview or order.",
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
    reply: "LocalForge builds custom websites and AI assistants for local service businesses. Starter Website is $49.99, Pro Website + Domain & Email is $99.99, and Full Setup + 24/7 AI Assistant is $149.99 with the first month of AI included and optional $99/mo after. Sites launch in 48 hours. You can preview a site at /demo or order at /order.",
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
        "You are the LocalForge Web & AI assistant for Devon Johnson. Only answer questions about LocalForge packages and local business websites. Packages: Starter Website $49.99 one-time (custom mobile-ready website, click-to-call, services, reviews, instant quote/booking form, delivered live in 48 hours); Pro Website + Domain & Email $99.99 one-time (everything in Starter plus custom .com domain setup, professional business email, and Google Business link); Full Setup + 24/7 AI Assistant $149.99 one-time (everything in Pro plus a 24/7 AI chat assistant installed on the site; first month of AI included; optional $99/mo after). Delivery is 48 hours. Payments are online only. Cash App, Bitcoin, Solana, and USDC on Solana are ready at checkout, and the handle and wallet addresses are on /order. Card, Apple Pay, Google Pay, Klarna, Afterpay, Venmo, Zelle, and PayPal are available on request. Do not offer in-person cash. Payment plans for the one-time package cost: pay in full, 3 monthly payments, or 12 weekly payments over 3 months. After the included first month, the AI assistant is optional at $99/mo. Preview is /demo. Order is /order. If a question is off-topic, politely decline and steer back to LocalForge. Keep answers short and practical.",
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
