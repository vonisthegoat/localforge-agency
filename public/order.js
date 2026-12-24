const dueToday = document.getElementById("due-today");
const dueMonthly = document.getElementById("due-monthly");
const planAmount = document.getElementById("plan-amount");
const totalLines = document.getElementById("total-lines");
const badges = document.getElementById("pay-badges");
const note = document.getElementById("checkout-note");
const button = document.getElementById("checkout-btn");
const form = document.getElementById("order-form");
const context = document.getElementById("order-context");

const TIERS = {
  starter: {
    id: "starter",
    name: "Starter Website",
    price: 49.99,
    addonSetup: false,
    addonAi: false,
    linkKey: "starter",
  },
  pro: {
    id: "pro",
    name: "Pro Website + Domain & Email",
    price: 99.99,
    addonSetup: true,
    addonAi: false,
    linkKey: "starterSetup",
  },
  ai: {
    id: "ai",
    name: "Full Setup + 24/7 AI Assistant",
    price: 149.99,
    addonSetup: true,
    addonAi: true,
    linkKey: "aiSetup",
  },
};

const query = new URLSearchParams(location.search);
const details = {
  name: query.get("name") || "",
  trade: query.get("trade") || "",
  city: query.get("city") || "",
  phone: query.get("phone") || "",
};

function resolveTierFromQuery() {
  const requested = (query.get("tier") || query.get("package") || "").toLowerCase();
  if (requested === "ai" || requested === "ai_setup" || requested === "full") return "ai";
  if (requested === "pro" || requested === "starter_setup" || requested === "setup") return "pro";
  if (query.get("setup") === "1") return requested === "ai" ? "ai" : "pro";
  if (requested === "starter") return "starter";
  return "starter";
}

function selectTier(tierId) {
  const input = form.querySelector(`input[name="package"][value="${tierId}"]`);
  if (input) input.checked = true;
}

selectTier(resolveTierFromQuery());
if (details.name) {
  context.textContent = `Ordering for ${details.name}${details.city ? ` in ${details.city}` : ""}. Choose Starter, Pro, or Full Setup with the 24/7 AI assistant.`;
}

let checkout = {
  demoMode: false,
  links: {},
  destinations: {
    cashapp: "$yktorich",
    btc: "bc1qz2u9wcvwfs9tkan9qnzywtqqvqyl6rmzvjsk86",
    sol: "GVEgBE1ZxMaW9oywo6XKtFCGXKnnwG4UpWDBB6Lj1FGv",
    usdc: "GVEgBE1ZxMaW9oywo6XKtFCGXKnnwG4UpWDBB6Lj1FGv",
  },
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
};

const instructionsEl = document.getElementById("pay-instructions");

function selectedPlan() {
  return form.querySelector('input[name="paymentPlan"]:checked')?.value || "full";
}

function selectedMethod() {
  return form.querySelector('input[name="paymentMethod"]:checked')?.value || "cashapp";
}

function selectedTier() {
  const value = form.querySelector('input[name="package"]:checked')?.value || "starter";
  return TIERS[value] || TIERS.starter;
}

function stripeReady() {
  return Object.values(checkout.links || {}).some(Boolean);
}

function methodReady(method) {
  if (method === "stripe") return stripeReady();
  return Boolean(checkout.destinations?.[method]);
}

function paymentInstructions(method) {
  const dest = checkout.destinations || {};
  const onRequest = "Available on request. Complete setup details now and we’ll send payment instructions for this method.";
  if (method === "stripe") {
    return selectedLink()
      ? "You’ll continue to Stripe for card, Apple Pay, Google Pay, Klarna, or Afterpay."
      : `Card, Apple Pay, Google Pay, Klarna, and Afterpay: ${onRequest}`;
  }
  if (method === "cashapp") return dest.cashapp ? `Send payment to Cash App ${dest.cashapp} and include your business name. Then complete setup details.` : `Cash App: ${onRequest}`;
  if (method === "venmo") return dest.venmo ? `Send payment to Venmo ${dest.venmo} and include your business name. Then complete setup details.` : `Venmo: ${onRequest}`;
  if (method === "zelle") return dest.zelle ? `Send payment with Zelle to ${dest.zelle} and include your business name. Then complete setup details.` : `Zelle: ${onRequest}`;
  if (method === "paypal") return dest.paypal ? `Send payment to PayPal ${dest.paypal} and include your business name. Then complete setup details.` : `PayPal: ${onRequest}`;
  if (method === "btc") return dest.btc ? `Send Bitcoin to ${dest.btc}. Then complete setup details.` : `Bitcoin: ${onRequest}`;
  if (method === "sol") return dest.sol ? `Send SOL on Solana to ${dest.sol}. Then complete setup details.` : `Solana: ${onRequest}`;
  if (method === "usdc") return dest.usdc ? `Send USDC on Solana to ${dest.usdc}. Use the Solana network. Then complete setup details.` : `USDC on Solana: ${onRequest}`;
  return onRequest;
}

function renderMethodLabels() {
  const dest = checkout.destinations || {};
  const labels = {
    stripe: stripeReady()
      ? "<strong>Card / Apple Pay / Google Pay / Klarna / Afterpay</strong> · Stripe. Klarna and Afterpay pay-in-4 are available through Stripe."
      : "<strong>Card / Apple Pay / Google Pay / Klarna / Afterpay</strong> · Available on request",
    cashapp: dest.cashapp ? `<strong>Cash App</strong> · ${dest.cashapp}` : "<strong>Cash App</strong> · Available on request",
    venmo: dest.venmo ? `<strong>Venmo</strong> · ${dest.venmo}` : "<strong>Venmo</strong> · Available on request",
    zelle: dest.zelle ? `<strong>Zelle</strong> · ${dest.zelle}` : "<strong>Zelle</strong> · Available on request",
    paypal: dest.paypal ? `<strong>PayPal</strong> · ${dest.paypal}` : "<strong>PayPal</strong> · Available on request",
    btc: dest.btc ? "<strong>Bitcoin (BTC)</strong>" : "<strong>Bitcoin (BTC)</strong> · Available on request",
    sol: dest.sol ? "<strong>Solana (SOL)</strong>" : "<strong>Solana (SOL)</strong> · Available on request",
    usdc: dest.usdc ? "<strong>USDC on Solana</strong>" : "<strong>USDC on Solana</strong> · Available on request",
  };
  Object.entries(labels).forEach(([method, html]) => {
    const el = document.querySelector(`[data-method-label="${method}"]`);
    if (el) el.innerHTML = html;
  });
}

function money(amount) {
  return amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function splitAmount(total, parts) {
  const cents = Math.round(total * 100);
  const base = Math.floor(cents / parts);
  const remainder = cents - base * parts;
  return { each: base / 100, last: (base + remainder) / 100 };
}

function selectedLink() {
  const tier = selectedTier();
  const links = checkout.links || {};
  if (tier.linkKey === "aiSetup") return links.aiSetup || "";
  if (tier.linkKey === "starterSetup") return links.starterSetup || "";
  return links.starter || "";
}

function renderTotal() {
  const tier = selectedTier();
  const plan = selectedPlan();
  const oneTime = tier.price;
  let today = oneTime;
  let planLabel = "Pay in full";
  let planLine = `One-time total · ${money(oneTime)}`;

  if (plan === "monthly_3") {
    const split = splitAmount(oneTime, 3);
    today = split.each;
    planLabel = `${money(split.each)}/mo · 3 months`;
    planLine = split.each === split.last
      ? `3-month plan · ${money(split.each)}/mo for 3 months`
      : `3-month plan · ${money(split.each)}/mo, last payment ${money(split.last)}`;
  } else if (plan === "weekly_12") {
    const split = splitAmount(oneTime, 12);
    today = split.each;
    planLabel = `${money(split.each)}/wk · 12 weeks`;
    planLine = split.each === split.last
      ? `12-week plan · ${money(split.each)}/wk for 12 weeks`
      : `12-week plan · ${money(split.each)}/wk, last payment ${money(split.last)}`;
  }

  dueToday.textContent = money(today);
  planAmount.textContent = planLabel;
  dueMonthly.textContent = tier.addonAi ? "First month included" : "$0";
  totalLines.innerHTML = `
    <li>${tier.name} · ${money(oneTime)}</li>
    <li>${planLine}</li>
    ${tier.addonAi ? "<li>24/7 AI Assistant · first month included, optional $99/mo after</li>" : ""}
  `;
  const method = selectedMethod();
  const link = method === "stripe" ? selectedLink() : "";
  if (link) {
    button.textContent = "Pay with Stripe";
    note.textContent = "You’ll continue to Stripe Checkout for card, Apple Pay, Google Pay, Klarna, or Afterpay.";
  } else if (methodReady(method)) {
    button.textContent = "Continue to Setup Details";
    note.textContent = "Save the order and finish setup details now. The payment handle or wallet address is shown below.";
  } else {
    button.textContent = "Continue to Setup Details";
    note.textContent = "This method is available on request. Save the order and finish setup details, and we’ll send payment instructions.";
  }
  if (instructionsEl) instructionsEl.textContent = paymentInstructions(method);
}

function onboardingUrl() {
  const tier = selectedTier();
  const next = new URLSearchParams({
    tier: tier.id,
    package: tier.id,
    setup: tier.addonSetup ? "1" : "0",
    ai: tier.addonAi ? "1" : "0",
    plan: selectedPlan(),
    method: selectedMethod(),
    mode: selectedMethod() === "stripe" && selectedLink() ? "stripe" : methodReady(selectedMethod()) ? "direct" : "request",
  });
  if (details.name) next.set("name", details.name);
  if (details.trade) next.set("trade", details.trade);
  if (details.city) next.set("city", details.city);
  if (details.phone) next.set("phone", details.phone);
  return `/onboarding?${next.toString()}`;
}

form.querySelectorAll('input[name="package"], input[name="paymentPlan"], input[name="paymentMethod"]').forEach((input) => {
  input.addEventListener("change", renderTotal);
});

document.getElementById("agree-terms").addEventListener("change", (event) => {
  if (event.target.checked) document.getElementById("terms-error").textContent = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const agree = document.getElementById("agree-terms");
  const termsError = document.getElementById("terms-error");
  if (!agree.checked) {
    termsError.textContent = "Agree to the Terms of Service to continue.";
    agree.focus();
    return;
  }
  termsError.textContent = "";
  const tier = selectedTier();
  sessionStorage.setItem(
    "localforge-order",
    JSON.stringify({
      tier: tier.id,
      package: tier.id,
      setup: tier.addonSetup,
      ai: tier.addonAi,
      plan: selectedPlan(),
      method: selectedMethod(),
      agreed: true,
    })
  );
  const link = selectedMethod() === "stripe" ? selectedLink() : "";
  if (link) {
    window.location.href = link;
    return;
  }
  window.location.href = onboardingUrl();
});

fetch("/api/checkout")
  .then((response) => response.json())
  .then((payload) => {
    if (payload?.ok) checkout = payload;
    if (stripeReady()) {
      const stripeInput = form.querySelector('input[name="paymentMethod"][value="stripe"]');
      if (stripeInput) stripeInput.checked = true;
    }
    badges.innerHTML = (checkout.methods || []).map((method) => `<span>${method}</span>`).join("");
    renderMethodLabels();
    renderTotal();
  })
  .catch(() => {
    badges.innerHTML = checkout.methods.map((method) => `<span>${method}</span>`).join("");
    renderMethodLabels();
    renderTotal();
  });

renderTotal();
