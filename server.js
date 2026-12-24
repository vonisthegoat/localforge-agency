import express from "express";
import { DatabaseSync } from "node:sqlite";
import { randomBytes, timingSafeEqual } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { answerChat } from "./chat-engine.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, "data");
const DB_PATH = join(DATA_DIR, "leads.db");
const TOKEN_PATH = join(DATA_DIR, "admin-token.txt");
const PORT = Number(process.env.PORT) || 3000;

mkdirSync(DATA_DIR, { recursive: true });

const db = new DatabaseSync(DB_PATH);
db.exec(`
  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_name TEXT NOT NULL,
    trade TEXT NOT NULL,
    city TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    current_site TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_name TEXT NOT NULL,
    owner_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    city TEXT NOT NULL,
    trade_services TEXT NOT NULL,
    brand_style TEXT,
    preferred_domain TEXT,
    notes TEXT,
    package_base TEXT NOT NULL,
    addon_setup INTEGER NOT NULL DEFAULT 0,
    addon_ai INTEGER NOT NULL DEFAULT 0,
    one_time_total REAL NOT NULL,
    monthly_total INTEGER NOT NULL,
    checkout_mode TEXT NOT NULL,
    payment_plan TEXT NOT NULL DEFAULT 'full',
    payment_method TEXT NOT NULL DEFAULT 'stripe',
    terms_accepted INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

const orderColumns = db.prepare("PRAGMA table_info(orders)").all();
if (!orderColumns.some((column) => column.name === "payment_plan")) {
  db.exec("ALTER TABLE orders ADD COLUMN payment_plan TEXT NOT NULL DEFAULT 'full'");
}
if (!orderColumns.some((column) => column.name === "payment_method")) {
  db.exec("ALTER TABLE orders ADD COLUMN payment_method TEXT NOT NULL DEFAULT 'stripe'");
}
if (!orderColumns.some((column) => column.name === "terms_accepted")) {
  db.exec("ALTER TABLE orders ADD COLUMN terms_accepted INTEGER NOT NULL DEFAULT 0");
}

const insertLead = db.prepare(`
  INSERT INTO leads (business_name, trade, city, phone, email, current_site)
  VALUES (?, ?, ?, ?, ?, ?)
`);
const listLeads = db.prepare(`
  SELECT id, business_name, trade, city, phone, email, current_site, created_at
  FROM leads
  ORDER BY id DESC
`);
const insertOrder = db.prepare(`
  INSERT INTO orders (
    business_name, owner_name, phone, email, city, trade_services, brand_style,
    preferred_domain, notes, package_base, addon_setup, addon_ai, one_time_total,
    monthly_total, checkout_mode, payment_plan, payment_method, terms_accepted
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);
const listOrders = db.prepare(`
  SELECT id, business_name, owner_name, phone, email, city, trade_services, brand_style,
         preferred_domain, notes, package_base, addon_setup, addon_ai, one_time_total,
         monthly_total, checkout_mode, payment_plan, payment_method, terms_accepted, created_at
  FROM orders
  ORDER BY id DESC
`);

function loadAdminToken() {
  if (process.env.ADMIN_TOKEN && process.env.ADMIN_TOKEN.trim()) {
    return process.env.ADMIN_TOKEN.trim();
  }
  if (existsSync(TOKEN_PATH)) {
    return readFileSync(TOKEN_PATH, "utf8").trim();
  }
  const token = randomBytes(18).toString("hex");
  writeFileSync(TOKEN_PATH, `${token}\n`, { mode: 0o600 });
  return token;
}

const ADMIN_TOKEN = loadAdminToken();

function tokensMatch(provided) {
  if (typeof provided !== "string" || !provided) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(ADMIN_TOKEN);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

function clean(value, max) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isPhone(value) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function isOptionalUrl(value) {
  if (!value) return true;
  try {
    const url = new URL(value.includes("://") ? value : `https://${value}`);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

const TIERS = {
  starter: {
    id: "starter",
    name: "Starter Website",
    price: 49.99,
    addonSetup: 0,
    addonAi: 0,
    monthlyTotal: 0,
    stripeEnv: "STRIPE_PAYMENT_LINK_STARTER",
    linkKey: "starter",
  },
  pro: {
    id: "pro",
    name: "Pro Website + Domain & Email",
    price: 99.99,
    addonSetup: 1,
    addonAi: 0,
    monthlyTotal: 0,
    stripeEnv: "STRIPE_PAYMENT_LINK_STARTER_SETUP",
    linkKey: "starterSetup",
  },
  ai: {
    id: "ai",
    name: "Full Setup + 24/7 AI Assistant",
    price: 149.99,
    addonSetup: 1,
    addonAi: 1,
    monthlyTotal: 0,
    stripeEnv: "STRIPE_PAYMENT_LINK_AI_SETUP",
    linkKey: "aiSetup",
  },
};

function paymentLinks() {
  return {
    starter: clean(process.env.STRIPE_PAYMENT_LINK_STARTER, 300),
    starterSetup: clean(process.env.STRIPE_PAYMENT_LINK_STARTER_SETUP, 300),
    aiSetup: clean(process.env.STRIPE_PAYMENT_LINK_AI_SETUP, 300),
  };
}

function checkoutTiers() {
  const links = paymentLinks();
  return Object.values(TIERS).map((tier) => ({
    id: tier.id,
    name: tier.name,
    price: tier.price,
    stripeEnv: tier.stripeEnv,
    stripeLink: links[tier.linkKey] || "",
  }));
}

function resolveTier(body = {}) {
  const requested = clean(body.tier || body.package, 40).toLowerCase();
  if (["ai", "ai_setup", "full", "full_setup"].includes(requested)) return TIERS.ai;
  if (["pro", "starter_setup", "setup"].includes(requested)) return TIERS.pro;
  if (requested === "starter" && !body.addonSetup && !body.addonAi && body.setup !== "1" && body.setup !== 1) {
    return TIERS.starter;
  }
  if (body.addonAi || body.ai === "1" || body.ai === 1 || body.ai === true) return TIERS.ai;
  if (body.addonSetup || body.setup === "1" || body.setup === 1 || body.setup === true) return TIERS.pro;
  return TIERS.starter;
}

const PAYMENT_METHODS = ["stripe", "cashapp", "venmo", "zelle", "paypal", "btc", "sol", "usdc"];

const PAYOUT_DEFAULTS = {
  cashapp: "$yktorich",
  btc: "bc1qz2u9wcvwfs9tkan9qnzywtqqvqyl6rmzvjsk86",
  sol: "GVEgBE1ZxMaW9oywo6XKtFCGXKnnwG4UpWDBB6Lj1FGv",
  usdc: "GVEgBE1ZxMaW9oywo6XKtFCGXKnnwG4UpWDBB6Lj1FGv",
};

function envOrDefault(name, fallback, max) {
  return clean(process.env[name], max) || fallback;
}

function paymentDestinations() {
  return {
    cashapp: envOrDefault("CASHAPP_HANDLE", PAYOUT_DEFAULTS.cashapp, 80),
    venmo: clean(process.env.VENMO_HANDLE, 80),
    zelle: clean(process.env.ZELLE_HANDLE, 120),
    paypal: clean(process.env.PAYPAL_HANDLE, 120),
    btc: envOrDefault("BTC_ADDRESS", PAYOUT_DEFAULTS.btc, 120),
    sol: envOrDefault("SOL_ADDRESS", PAYOUT_DEFAULTS.sol, 120),
    usdc: envOrDefault("USDC_ADDRESS", PAYOUT_DEFAULTS.usdc, 120),
  };
}

function stripeConfigured() {
  return Object.values(paymentLinks()).some(Boolean);
}

function checkoutModeFor(method) {
  if (method === "stripe") return stripeConfigured() ? "stripe" : "request";
  return paymentDestinations()[method] ? "direct" : "request";
}

const recentByIp = new Map();
function rateLimited(ip, limit = 8) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const key = `${ip}:${limit}`;
  const stamps = (recentByIp.get(key) || []).filter((t) => now - t < windowMs);
  if (stamps.length >= limit) {
    recentByIp.set(key, stamps);
    return true;
  }
  stamps.push(now);
  recentByIp.set(key, stamps);
  return false;
}

function clientIp(req) {
  return req.headers["x-forwarded-for"]?.toString().split(",")[0].trim() || req.socket.remoteAddress || "unknown";
}

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "32kb" }));
app.use(express.urlencoded({ extended: false, limit: "32kb" }));
app.use(express.static(join(__dirname, "public"), { extensions: ["html"] }));

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/checkout", (_req, res) => {
  const links = paymentLinks();
  const destinations = paymentDestinations();
  const livePayout = stripeConfigured() || Object.values(destinations).some(Boolean);
  res.json({
    ok: true,
    demoMode: !livePayout,
    tiers: checkoutTiers(),
    links,
    destinations,
    methods: [
      "Card / Apple Pay / Google Pay / Klarna / Afterpay",
      "Cash App",
      "Venmo",
      "Zelle",
      "PayPal",
      "Bitcoin (BTC)",
      "Solana (SOL)",
      "USDC on Solana",
    ],
  });
});

app.post("/api/chat", async (req, res) => {
  if (rateLimited(clientIp(req), 40)) {
    return res.status(429).json({ ok: false, error: "Too many messages. Please wait a few minutes." });
  }
  const message = clean(req.body?.message, 500);
  const history = Array.isArray(req.body?.history) ? req.body.history.slice(-6) : [];
  if (!message) {
    return res.status(400).json({ ok: false, error: "Enter a question." });
  }
  try {
    const answer = await answerChat(message, history);
    return res.json({ ok: true, ...answer });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ ok: false, error: "The assistant could not answer just now." });
  }
});

app.post("/api/leads", (req, res) => {
  if (rateLimited(clientIp(req))) {
    return res.status(429).json({ ok: false, error: "Too many requests. Please wait a few minutes and try again." });
  }

  if (clean(req.body?.company_website, 200)) {
    return res.json({ ok: true, id: 0 });
  }

  const businessName = clean(req.body?.businessName, 120);
  const trade = clean(req.body?.trade, 80);
  const city = clean(req.body?.city, 80);
  const phone = clean(req.body?.phone, 40);
  const email = clean(req.body?.email, 120).toLowerCase();
  const currentSite = clean(req.body?.currentSite, 200);

  const errors = {};
  if (businessName.length < 2) errors.businessName = "Enter your business name.";
  if (trade.length < 2) errors.trade = "Tell us your type of business.";
  if (city.length < 2) errors.city = "Enter your city.";
  if (!isPhone(phone)) errors.phone = "Enter a valid phone number.";
  if (!isEmail(email)) errors.email = "Enter a valid email address.";
  if (!isOptionalUrl(currentSite)) errors.currentSite = "Enter a valid website or Facebook link, or leave this blank.";

  if (Object.keys(errors).length) {
    return res.status(400).json({ ok: false, errors });
  }

  const result = insertLead.run(businessName, trade, city, phone, email, currentSite || null);
  return res.status(201).json({
    ok: true,
    id: Number(result.lastInsertRowid),
    businessName,
  });
});

app.post("/api/onboarding", (req, res) => {
  if (rateLimited(clientIp(req), 12)) {
    return res.status(429).json({ ok: false, error: "Too many requests. Please wait a few minutes and try again." });
  }

  const businessName = clean(req.body?.businessName, 120);
  const ownerName = clean(req.body?.ownerName, 120);
  const phone = clean(req.body?.phone, 40);
  const email = clean(req.body?.email, 120).toLowerCase();
  const city = clean(req.body?.city, 120);
  const tradeServices = clean(req.body?.tradeServices, 400);
  const brandStyle = clean(req.body?.brandStyle, 200);
  const preferredDomain = clean(req.body?.preferredDomain, 160);
  const notes = clean(req.body?.notes, 800);
  const tier = resolveTier(req.body || {});
  const addonSetup = tier.addonSetup;
  const addonAi = tier.addonAi;
  const requestedPlan = clean(req.body?.paymentPlan, 20);
  const paymentPlan = ["full", "monthly_3", "weekly_12"].includes(requestedPlan) ? requestedPlan : "full";
  const requestedMethod = clean(req.body?.paymentMethod, 20);
  const paymentMethod = PAYMENT_METHODS.includes(requestedMethod) ? requestedMethod : "stripe";
  const oneTimeTotal = tier.price;
  const monthlyTotal = tier.monthlyTotal;

  const errors = {};
  if (businessName.length < 2) errors.businessName = "Enter the business name.";
  if (ownerName.length < 2) errors.ownerName = "Enter the owner name.";
  if (!isPhone(phone)) errors.phone = "Enter a valid phone number.";
  if (!isEmail(email)) errors.email = "Enter a valid email address.";
  if (city.length < 2) errors.city = "Enter the city or service area.";
  if (tradeServices.length < 2) errors.tradeServices = "Tell us the type of business and main services.";
  if (req.body?.agreeTerms !== true && req.body?.agreeTerms !== "true" && req.body?.agreeTerms !== "on") {
    errors.agreeTerms = "Agree to the Terms of Service to continue.";
  }

  if (Object.keys(errors).length) {
    return res.status(400).json({ ok: false, errors });
  }

  const result = insertOrder.run(
    businessName,
    ownerName,
    phone,
    email,
    city,
    tradeServices,
    brandStyle || null,
    preferredDomain || null,
    notes || null,
    tier.name,
    addonSetup,
    addonAi,
    oneTimeTotal,
    monthlyTotal,
    checkoutModeFor(paymentMethod),
    paymentPlan,
    paymentMethod,
    1,
  );

  return res.status(201).json({
    ok: true,
    id: Number(result.lastInsertRowid),
    businessName,
    tier: tier.id,
    tierName: tier.name,
    oneTimeTotal,
    monthlyTotal,
    addonAi: Boolean(addonAi),
  });
});

app.get("/api/leads", (req, res) => {
  const header = req.headers.authorization || "";
  const bearer = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  const token = bearer || clean(req.query.token, 200);
  if (!tokensMatch(token)) {
    return res.status(401).json({ ok: false, error: "Unauthorized" });
  }
  return res.json({ ok: true, leads: listLeads.all(), orders: listOrders.all() });
});

app.get(["/demo", "/order", "/onboarding", "/leads", "/terms", "/privacy", "/outreach"], (req, res) => {
  const page = req.path.slice(1);
  res.sendFile(join(__dirname, "public", `${page}.html`));
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ ok: false, error: "Something went wrong. Please try again." });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`LocalForge running at http://localhost:${PORT}`);
  console.log(`Lead inbox: http://localhost:${PORT}/leads`);
  if (!process.env.ADMIN_TOKEN) {
    console.log(`Admin token saved in data/admin-token.txt`);
  }
});
