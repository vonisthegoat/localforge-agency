const form = document.getElementById("onboarding-form");
const success = document.getElementById("onboarding-success");
const statusEl = document.getElementById("onboarding-status");
const summary = document.getElementById("onboarding-summary");
const query = new URLSearchParams(location.search);

const TIERS = {
  starter: { id: "starter", name: "Starter Website", price: 49.99, addonSetup: false, addonAi: false },
  pro: { id: "pro", name: "Pro Website + Domain & Email", price: 99.99, addonSetup: true, addonAi: false },
  ai: { id: "ai", name: "Full Setup + 24/7 AI Assistant", price: 149.99, addonSetup: true, addonAi: true },
};

const savedOrder = JSON.parse(sessionStorage.getItem("localforge-order") || "{}");
const planParam = query.get("plan") || savedOrder.plan || "full";
const methodParam = query.get("method") || savedOrder.method || "stripe";
const allowedMethods = ["stripe", "cashapp", "venmo", "zelle", "paypal", "btc", "sol", "usdc"];

function resolveTier() {
  const requested = (query.get("tier") || query.get("package") || savedOrder.tier || savedOrder.package || "").toLowerCase();
  if (requested === "ai" || requested === "ai_setup" || requested === "full") return TIERS.ai;
  if (requested === "pro" || requested === "starter_setup" || requested === "setup") return TIERS.pro;
  if (requested === "starter" && query.get("setup") !== "1" && savedOrder.setup !== true) return TIERS.starter;
  const setup = query.has("setup") ? query.get("setup") === "1" : savedOrder.setup === true;
  const ai = query.has("ai") ? query.get("ai") === "1" : savedOrder.ai === true;
  if (ai || query.get("package") === "ai") return TIERS.ai;
  if (setup || query.get("setup") === "1") return TIERS.pro;
  return TIERS.starter;
}

const tier = resolveTier();
const selection = {
  tier: tier.id,
  addonSetup: tier.addonSetup,
  addonAi: tier.addonAi,
  paymentPlan: ["full", "monthly_3", "weekly_12"].includes(planParam) ? planParam : "full",
  paymentMethod: allowedMethods.includes(methodParam) ? methodParam : "stripe",
  checkoutMode: query.get("mode") === "stripe" ? "stripe" : query.get("mode") === "request" ? "request" : "direct",
};

const methodLabels = {
  stripe: "Card / Apple Pay / Google Pay / Klarna / Afterpay",
  cashapp: "Cash App",
  venmo: "Venmo",
  zelle: "Zelle",
  paypal: "PayPal",
  btc: "Bitcoin (BTC)",
  sol: "Solana (SOL)",
  usdc: "USDC on Solana",
};

const planLabels = {
  full: "Pay in Full",
  monthly_3: "3-Month Plan (Monthly)",
  weekly_12: "12-Week Plan (Weekly)",
};

function money(amount) {
  return Number(amount).toLocaleString("en-US", { style: "currency", currency: "USD" });
}

if (query.get("name")) document.getElementById("businessName").value = query.get("name");
if (query.get("phone")) document.getElementById("phone").value = query.get("phone");
if (query.get("city")) document.getElementById("city").value = query.get("city");
if (query.get("trade")) document.getElementById("tradeServices").value = query.get("trade");
if (savedOrder.agreed) document.getElementById("agree-terms").checked = true;

const monthly = selection.addonAi ? " First month of AI is included; optional $99/mo after." : "";
summary.textContent = `Selected: ${tier.name}. Payment plan: ${planLabels[selection.paymentPlan]}. Payment method: ${methodLabels[selection.paymentMethod]}. One-time total ${money(tier.price)}.${monthly} We’ll use these details to launch the site in 48 hours.`;

function paymentInstructions(method, checkout) {
  const dest = checkout.destinations || {};
  const pending = "This method is available on request. We’ll send payment instructions and the amount next.";
  if (method === "stripe") {
    const links = checkout.links || {};
    const hasLink = Boolean(links.starter || links.starterSetup || links.aiSetup);
    return hasLink ? "If you still need to pay, use the Stripe link for card, Apple Pay, Google Pay, Klarna, or Afterpay." : `Card, Apple Pay, Google Pay, Klarna, and Afterpay are available on request. ${pending}`;
  }
  if (method === "cashapp") return dest.cashapp ? `Pay with Cash App to ${dest.cashapp} and include your business name.` : `Cash App: ${pending}`;
  if (method === "venmo") return dest.venmo ? `Pay with Venmo to ${dest.venmo} and include your business name.` : `Venmo: ${pending}`;
  if (method === "zelle") return dest.zelle ? `Pay with Zelle to ${dest.zelle} and include your business name.` : `Zelle: ${pending}`;
  if (method === "paypal") return dest.paypal ? `Pay with PayPal to ${dest.paypal} and include your business name.` : `PayPal: ${pending}`;
  if (method === "btc") return dest.btc ? `Send Bitcoin to ${dest.btc}.` : `Bitcoin: ${pending}`;
  if (method === "sol") return dest.sol ? `Send SOL on Solana to ${dest.sol}.` : `Solana: ${pending}`;
  if (method === "usdc") return dest.usdc ? `Send USDC on Solana to ${dest.usdc}. Use the Solana network.` : `USDC on Solana: ${pending}`;
  return pending;
}

function setError(name, message) {
  const el = document.querySelector(`[data-error-for="${name}"]`);
  if (el) el.textContent = message || "";
}

document.getElementById("agree-terms").addEventListener("change", (event) => {
  if (event.target.checked) setError("agreeTerms", "");
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  ["businessName", "ownerName", "phone", "email", "city", "tradeServices", "agreeTerms"].forEach((name) => setError(name, ""));
  statusEl.textContent = "";

  const agree = document.getElementById("agree-terms");
  if (!agree.checked) {
    setError("agreeTerms", "Agree to the Terms of Service to continue.");
    agree.focus();
    return;
  }

  const data = Object.fromEntries(new FormData(form).entries());
  const payload = {
    ...data,
    tier: selection.tier,
    package: selection.tier,
    addonSetup: selection.addonSetup,
    addonAi: selection.addonAi,
    paymentPlan: selection.paymentPlan,
    paymentMethod: selection.paymentMethod,
    checkoutMode: selection.checkoutMode,
    agreeTerms: true,
  };

  try {
    const response = await fetch("/api/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json();
    if (!response.ok || !result.ok) {
      if (result.errors) {
        Object.entries(result.errors).forEach(([name, message]) => setError(name, message));
      }
      throw new Error(result.error || "Please check the form and try again.");
    }
    form.hidden = true;
    success.hidden = false;
    document.getElementById("success-title").textContent = `Setup saved for ${result.businessName}.`;
    const checkout = await fetch("/api/checkout").then((response) => response.json()).catch(() => ({}));
    document.getElementById("success-copy").textContent =
      `We have the details for ${result.tierName || tier.name} at ${money(result.oneTimeTotal)}${result.addonAi || selection.addonAi ? ". First month of AI is included; optional $99/mo after" : ""}. ${paymentInstructions(selection.paymentMethod, checkout)} Launch target is 48 hours.`;
  } catch (error) {
    statusEl.textContent = error.message || "Something went wrong. Please try again.";
  }
});
